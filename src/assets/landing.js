/* Landing page behaviour (FR-140): reveal on scroll, the word-by-word
   statement, the active section in the header and the reading progress bar.
   Without JS the page is complete: the .js class that hides content for the
   reveal is only set by the inline script in the head. */
(function () {
  var say = document.getElementById('lp-say');
  if (say) {
    var words = say.textContent.trim().split(/\s+/);
    say.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.style.setProperty('--i', i);
      s.textContent = w;
      say.appendChild(s);
      if (i < words.length - 1) say.appendChild(document.createTextNode(' '));
    });
  }

  document.querySelectorAll('[data-rv]').forEach(function (el) {
    Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty('--i', i); });
  });

  var targets = document.querySelectorAll('[data-rv], .lp-statement');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function (el) { reveal.observe(el); });

  var links = Array.prototype.slice.call(document.querySelectorAll('#lp-nav a[href^="#"]'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  var bar = document.getElementById('lp-progress');
  var progress = function () {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + '%';
  };
  window.addEventListener('scroll', progress, { passive: true });
  progress();
})();
