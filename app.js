/* Phone menu: closes after a choice, a tap outside, or Escape. */
(function () {
  var m = document.querySelector('header details');
  if (!m) return;
  m.addEventListener('click', function (e) { if (e.target.closest('a')) m.open = false; });
  document.addEventListener('click', function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
})();
