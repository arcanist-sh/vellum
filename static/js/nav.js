// Header behaviour: the mobile menu button and click/touch support for the desktop dropdowns
// (hover and keyboard focus are handled in CSS).
(function () {
  var header = document.querySelector('.header');
  if (!header) return;

  var toggle = header.querySelector('.header__toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('header--open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    header.querySelectorAll('.header__mobile a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('header--open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var dropdowns = header.querySelectorAll('.header__dropdown');
  function close(except) {
    dropdowns.forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove('open');
      var t = dd.querySelector('.header__dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
  dropdowns.forEach(function (dd) {
    var t = dd.querySelector('.header__dropdown-toggle');
    if (!t) return;
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      close(dd);
    });
  });
  document.addEventListener('click', function () { close(null); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    close(null);
    if (toggle && header.classList.contains('header--open')) { header.classList.remove('header--open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
})();
