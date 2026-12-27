/* Landing page behaviour (FR-140): reveal on scroll, the active section in the
   header and closing the phone menu. Without JS the page is complete: the .js
   class that hides content for the reveal is only set by the inline script in
   the head, and the menu is a native <details>. */
(function () {
  var menu = document.getElementById('lp-menu');
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });

  var targets = document.querySelectorAll('[data-rv]');
  targets.forEach(function (el) {
    Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty('--i', i); });
  });
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  targets.forEach(function (el) { reveal.observe(el); });

  var links = Array.prototype.slice.call(document.querySelectorAll('#lp-nav a[href^="#"]'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
})();
