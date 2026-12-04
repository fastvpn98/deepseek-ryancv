(function(){
  var grid = document.getElementById('grid');
  var countEl = document.getElementById('count');
  var data = [];
  var fa = function(n){ return String(n).replace(/\d/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'[+d]; }); };

  function shade(hex, amt){
    var h = (hex || '#78cc6d').replace('#','');
    if(h.length === 3) h = h.split('').map(function(c){return c+c;}).join('');
    var r = parseInt(h.substr(0,2),16), g = parseInt(h.substr(2,2),16), b = parseInt(h.substr(4,2),16);
    r = Math.max(0, Math.min(255, r + amt));
    g = Math.max(0, Math.min(255, g + amt));
    b = Math.max(0, Math.min(255, b + amt));
    return '#' + [r,g,b].map(function(v){ return ('0'+v.toString(16)).slice(-2); }).join('');
  }

  function card(t){
    var a = t.accent || '#78cc6d';
    return '<a class="theme-card" href="../?theme=' + t.slug + '" data-ui="' + t.ui + '">'
      + '<div class="theme-swatch" style="--c1:' + a + ';--c2:' + shade(a, -55) + '">'
      + '<i></i><i></i><i></i></div>'
      + '<span class="theme-dot" style="background:' + a + '"></span>'
      + '<div class="theme-body"><strong>' + t.name.fa + '</strong>'
      + '<span>' + t.name.en + ' · ' + a + '</span></div></a>';
  }

  function draw(filter){
    var list = filter === 'all' ? data : data.filter(function(t){ return t.ui === filter; });
    grid.innerHTML = list.map(card).join('');
    countEl.textContent = fa(list.length) + ' دمو';
  }

  document.getElementById('filters').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    [].forEach.call(this.querySelectorAll('button'), function(x){ x.classList.remove('on'); });
    b.classList.add('on');
    draw(b.dataset.f);
  });

  fetch('../data/themes.json').then(function(r){ return r.json(); }).then(function(json){
    data = json; draw('all');
  }).catch(function(){
    grid.innerHTML = '<p>خواندن فهرست تم‌ها ناموفق بود.</p>';
  });
})();
