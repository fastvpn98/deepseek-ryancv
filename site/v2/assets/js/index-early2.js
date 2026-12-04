/* تم فعال: ?theme=slug یا انتخاب قبلی کاربر.
   به‌جای document.write، یک link در انتهای head ساخته می‌شود تا در آبشار CSS آخر باشد و قطعاً برنده شود. */
(function(){
  try{
    var m = location.search.match(/[?&]theme=([a-z0-9-]+)/);
    var t = m ? m[1] : localStorage.getItem('rc-theme');
    if(!t || !/^[a-z0-9-]+$/.test(t)) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.id = 'theme-css';
    l.href = 'assets/css/themes/' + t + '.css';
    document.head.appendChild(l);
    localStorage.setItem('rc-theme', t);
  }catch(e){}
})();
