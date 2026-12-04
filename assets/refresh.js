/* SB2 site refresh: tap-to-open menu on small screens. */
(function () {
  function init() {
    var header = document.getElementById('header');
    var main = document.getElementById('header-main');
    var right = document.getElementById('header-right');
    if (!header || !main || !right || document.querySelector('.sb2-nav-toggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sb2-nav-toggle';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'header-right');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    main.insertBefore(btn, right);
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('sb2-nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
