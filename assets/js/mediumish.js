/* Journal for Wellbeing: small site behaviours.
   Header is sticky (CSS), anchor scrolling is native (CSS smooth scroll
   with scroll-margin), so this file only handles the mobile menu,
   the newsletter alertbar, and spoilers. */

(function () {
  'use strict';

  /* Mobile menu */
  var menuBtn = document.querySelector('.jw-menu-btn');
  var panel = document.getElementById('jw-navpanel');
  if (menuBtn && panel) {
    menuBtn.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
    panel.addEventListener('click', function (evt) {
      if (evt.target.closest('a')) {
        panel.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Menu';
      }
    });
  }

  /* Spoilers */
  document.addEventListener('click', function (evt) {
    var spoiler = evt.target.closest('.spoiler');
    if (spoiler) spoiler.classList.remove('spoiler');
  });

  /* Newsletter alertbar appears after a little scrolling (if enabled) */
  var alertbar = document.querySelector('.alertbar');
  if (alertbar) {
    alertbar.style.display = 'none';
    window.addEventListener('scroll', function () {
      alertbar.style.display = window.scrollY > 280 ? 'block' : 'none';
    }, { passive: true });
  }
})();
