(function () {
  'use strict';

  // The site is English-only.
  document.documentElement.setAttribute('lang', 'en');
  try { localStorage.removeItem('fg.lang'); } catch (_) {}

  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  document.querySelectorAll('.js-copy-email').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var email = a.getAttribute('data-email');
      if (!email || !navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(function () {
        a.querySelectorAll('.email-label').forEach(function (s) { s.hidden = true; });
        a.querySelectorAll('.email-copied').forEach(function (s) { s.hidden = false; });
        setTimeout(function () {
          a.querySelectorAll('.email-label').forEach(function (s) { s.hidden = false; });
          a.querySelectorAll('.email-copied').forEach(function (s) { s.hidden = true; });
        }, 1500);
      }).catch(function () {});
    });
  });
})();
