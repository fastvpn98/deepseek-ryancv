// deepseek-ryancv — static assets + published-content API (KV)
// همهٔ فایل‌های سایت در ./site هستند و با binding ASSETS سرو می‌شوند.
// /api/content : محتوای منتشرشده را می‌خواند/می‌نویسد تا محتوا روی هر دستگاهی بماند.

const MAX_BODY = 512 * 1024; // ۵۱۲ کیلوبایت
const KEY_PUBLISHED = 'published';
const KEY_OWNER = 'owner';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function handleContent(request, env) {
  if (request.method === 'GET') {
    const raw = await env.CONTENT.get(KEY_PUBLISHED);
    const updatedAt = await env.CONTENT.get('updatedAt');
    if (!raw) return json({ exists: false, updatedAt: null });
    return new Response(raw, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'x-updated-at': updatedAt || '',
      },
    });
  }

  if (request.method === 'PUT' || request.method === 'POST') {
    const key = (request.headers.get('x-publish-key') || '').trim();
    if (key.length < 16) return json({ error: 'کلید انتشار لازم است (حداقل ۱۶ نویسه)' }, 401);

    const len = Number(request.headers.get('content-length') || 0);
    if (len > MAX_BODY) return json({ error: 'حجم محتوا بیش از حد مجاز است' }, 413);

    const body = await request.text();
    if (body.length > MAX_BODY) return json({ error: 'حجم محتوا بیش از حد مجاز است' }, 413);

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return json({ error: 'JSON نامعتبر' }, 400);
    }
    if (!data || !Array.isArray(data.sections)) return json({ error: 'ساختار محتوا نامعتبر است' }, 400);

    const hash = await sha256(key);
    const owner = await env.CONTENT.get(KEY_OWNER);
    if (owner && owner !== hash) return json({ error: 'این سایت قبلاً با کلید دیگری ثبت شده است' }, 403);

    if (!owner) await env.CONTENT.put(KEY_OWNER, hash);
    const updatedAt = new Date().toISOString();
    await env.CONTENT.put(KEY_PUBLISHED, body);
    await env.CONTENT.put('updatedAt', updatedAt);
    return json({ ok: true, updatedAt, claimed: !owner, sections: data.sections.length });
  }

  return json({ error: 'متد مجاز نیست' }, 405);
}

// ---------- رسانه (تصاویر) روی KV ----------
const MEDIA_MAX = 4 * 1024 * 1024; // ۴ مگابایت
const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml'];
const KEY_MEDIA_INDEX = 'media:index';

async function ownerOk(request, env) {
  const key = (request.headers.get('x-publish-key') || '').trim();
  if (key.length < 16) return { ok: false, reason: 'کلید انتشار لازم است (حداقل ۱۶ نویسه)' };
  const owner = await env.CONTENT.get(KEY_OWNER);
  if (!owner) return { ok: false, reason: 'سایت هنوز ثبت نشده — اول محتوا را یک بار منتشر کن' };
  const hash = await sha256(key);
  if (hash !== owner) return { ok: false, reason: 'کلید انتشار نادرست است' };
  return { ok: true };
}

async function readIndex(env) {
  const raw = await env.MEDIA.get(KEY_MEDIA_INDEX);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function safeName(name) {
  const base = String(name || 'file').split('/').pop().toLowerCase();
  return base.replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(-60) || 'file';
}

async function handleMedia(request, env) {
  const url = new URL(request.url);

  // فهرست رسانه‌ها
  if (request.method === 'GET') {
    const index = await readIndex(env);
    return json({ items: index });
  }

  const auth = await ownerOk(request, env);
  if (!auth.ok) return json({ error: auth.reason }, 401);

  // حذف
  if (request.method === 'DELETE') {
    const id = url.searchParams.get('id') || '';
    if (!id) return json({ error: 'شناسه لازم است' }, 400);
    const index = await readIndex(env);
    if (!index.some((m) => m.id === id)) return json({ error: 'یافت نشد' }, 404);
    await env.MEDIA.delete('m:' + id);
    const next = index.filter((m) => m.id !== id);
    await env.MEDIA.put(KEY_MEDIA_INDEX, JSON.stringify(next));
    return json({ ok: true, items: next });
  }

  if (request.method !== 'POST') return json({ error: 'متد مجاز نیست' }, 405);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'بدنهٔ درخواست باید multipart/form-data باشد' }, 400);
  }
  const file = form.get('file');
  if (!file || typeof file === 'string') return json({ error: 'فایل پیدا نشد (فیلد file)' }, 400);
  if (!MEDIA_TYPES.includes(file.type)) return json({ error: 'فقط تصویر مجاز است: jpg, png, webp, avif, gif, svg' }, 415);
  if (file.size > MEDIA_MAX) return json({ error: 'حجم تصویر باید کمتر از ۴ مگابایت باشد' }, 413);

  const bytes = await file.arrayBuffer();
  const stamp = Date.now().toString(36);
  const slug = safeName(file.name);
  const id = stamp + '-' + slug;
  const record = { id, name: slug, size: bytes.byteLength, ct: file.type, at: new Date().toISOString() };

  await env.MEDIA.put('m:' + id, bytes, { metadata: { ct: file.type } });
  const index = await readIndex(env);
  const next = [record].concat(index).slice(0, 200);
  await env.MEDIA.put(KEY_MEDIA_INDEX, JSON.stringify(next));
  return json({ ok: true, item: record, url: '/media/' + id, items: next });
}

async function serveMedia(id, env) {
  const item = await env.MEDIA.getWithMetadata('m:' + id, { type: 'arrayBuffer' });
  if (!item || !item.value) return json({ error: 'تصویر یافت نشد' }, 404);
  const ct = (item.metadata && item.metadata.ct) || 'application/octet-stream';
  return new Response(item.value, {
    headers: {
      'content-type': ct,
      'cache-control': 'public, max-age=31536000, immutable',
      etag: '"' + id + '"',
    },
  });
}

async function handleStatus(request, env) {
  const owner = await env.CONTENT.get(KEY_OWNER);
  const updatedAt = await env.CONTENT.get('updatedAt');
  return json({ claimed: Boolean(owner), updatedAt: updatedAt || null });
}

// ---------- فرم تماس: پیام‌ها در KV ----------
const KEY_MSGS = 'contact:index';
const MSG_MAX = 40;           // سقف پیام‌های نگه‌داری‌شده
const MSG_BODY_MAX = 4000;

function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
}

async function readMsgs(env) {
  const raw = await env.CONTENT.get(KEY_MSGS);
  if (!raw) return [];
  try { const a = JSON.parse(raw); return Array.isArray(a) ? a : []; } catch { return []; }
}

async function handleContact(request, env) {
  const url = new URL(request.url);

  // خواندن پیام‌ها: فقط با کلید انتشار
  if (request.method === 'GET') {
    const ok = await ownerOk(request, env);
    if (!ok.ok) return json({ error: ok.reason }, 401);
    const list = await readMsgs(env);
    return json({ items: list, count: list.length });
  }

  if (request.method === 'DELETE') {
    const ok = await ownerOk(request, env);
    if (!ok.ok) return json({ error: ok.reason }, 401);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'شناسه لازم است' }, 400);
    const list = (await readMsgs(env)).filter((m) => m.id !== id);
    await env.CONTENT.put(KEY_MSGS, JSON.stringify(list));
    return json({ ok: true, count: list.length });
  }

  if (request.method !== 'POST') return json({ error: 'متد مجاز نیست' }, 405);

  // ارسال: عمومی (بازدیدکننده)
  let body;
  try { body = await request.json(); } catch { return json({ error: 'بدنهٔ نامعتبر' }, 400); }

  const name = clean(body.name, 80);
  const email = clean(body.email, 160);
  const message = clean(body.message, MSG_BODY_MAX);
  const trap = clean(body.company, 80); // تلهٔ ربات: بازدیدکنندهٔ واقعی این را پر نمی‌کند
  if (trap) return json({ ok: true, stored: false });
  if (!name || !message) return json({ error: 'نام و متن پیام لازم است' }, 400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return json({ error: 'ایمیل نامعتبر است' }, 400);

  // نرخ‌محدودی ساده: حداکثر ۵ پیام در ۱۰ دقیقه از یک هش IP
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const ipHash = (await sha256(ip + '|' + (env.SALT || 'rc'))).slice(0, 12);
  const rlKey = 'rl:' + ipHash;
  const hits = Number(await env.CONTENT.get(rlKey) || 0);
  if (hits >= 5) return json({ error: 'تعداد پیام‌ها زیاد است؛ کمی بعد تلاش کن' }, 429);
  await env.CONTENT.put(rlKey, String(hits + 1), { expirationTtl: 600 });

  const list = await readMsgs(env);
  const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, email, message, at: new Date().toISOString(), read: false };
  list.unshift(item);
  await env.CONTENT.put(KEY_MSGS, JSON.stringify(list.slice(0, MSG_MAX)));
  return json({ ok: true, stored: true, count: Math.min(list.length, MSG_MAX) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/api/content' || path === '/api/content/') {
      try {
        return await handleContent(request, env);
      } catch (err) {
        return json({ error: 'خطای سرور', detail: String(err).slice(0, 200) }, 500);
      }
    }
    if (path === '/api/media' || path === '/api/media/') {
      try {
        return await handleMedia(request, env);
      } catch (err) {
        return json({ error: 'خطای سرور رسانه', detail: String(err).slice(0, 200) }, 500);
      }
    }
    if (path.startsWith('/media/')) {
      try {
        return await serveMedia(decodeURIComponent(path.slice(7)), env);
      } catch (err) {
        return json({ error: 'خطای سرور' }, 500);
      }
    }
    if (path === '/api/contact' || path === '/api/contact/') {
      try {
        return await handleContact(request, env);
      } catch (err) {
        return json({ error: 'خطای سرور تماس', detail: String(err).slice(0, 200) }, 500);
      }
    }
    if (path === '/api/status') {
      try {
        return await handleStatus(request, env);
      } catch (err) {
        return json({ error: 'خطای سرور' }, 500);
      }
    }
    if (path.startsWith('/api/')) return json({ error: 'مسیر ناشناخته' }, 404);

    return env.ASSETS.fetch(request);
  },
};
