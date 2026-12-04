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
    if (!raw) return json({ exists: false, updatedAt: null }, 404);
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

async function handleStatus(request, env) {
  const owner = await env.CONTENT.get(KEY_OWNER);
  const updatedAt = await env.CONTENT.get('updatedAt');
  return json({ claimed: Boolean(owner), updatedAt: updatedAt || null });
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
