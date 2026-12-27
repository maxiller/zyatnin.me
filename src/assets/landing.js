/* Landing (FR-140) and blog choice (FR-143) behaviour: the split screen that assembles while the
   page scrolls, reveal on scroll, the active section in the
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

  // Each row of the split screen docks as it rises from the bottom edge of the
  // window to about two thirds of its height, and leaves again on the way back.
  var device = document.querySelector('.lp-device');
  if (device) assembleOnScroll(device);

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

  function assembleOnScroll(device) {
    var glass = device.querySelector('.lp-glass');
    var parts = Array.prototype.slice.call(device.querySelectorAll('.lp-part, .lp-glass li'));
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var queued = false;
    function assemble() {
      queued = false;
      var h = window.innerHeight;
      var top = device.getBoundingClientRect().top;
      var state = parts.map(function (el) {
        if (calm.matches) return 1;
        // offsetTop ignores transforms, so a moving part does not chase itself
        var y = top + el.offsetTop + el.offsetHeight / 2 + (glass.contains(el) ? glass.offsetTop : 0);
        var p = Math.min(1, Math.max(0, (h * 0.98 - y) / (h * 0.34)));
        return 1 - Math.pow(1 - p, 2);
      });
      parts.forEach(function (el, i) { el.style.setProperty('--p', state[i].toFixed(3)); });
      device.style.setProperty('--built', Math.min.apply(null, state).toFixed(3));
    }
    function queue() {
      if (!queued) { queued = true; requestAnimationFrame(assemble); }
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    calm.addEventListener('change', queue);
    assemble();
  }
})();
