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

  // Scrolling only starts a row of the split screen: it then docks at its own
  // pace and stays. The skills beside a row appear once the row has stopped.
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
    var DOCK = 800; // how long a row travels, ms
    var DRAW = 300; // how long a step appears on its own glass, ms
    var GROW = 350; // how long the glass column stretches to the next step, ms
    var STEP = 140; // the least time between the starts of two rows, ms
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (calm.matches) return;
    var stage = device.closest('.lp-stage');
    var glass = device.querySelector('.lp-glass');
    var list = function (root, selector) { return Array.prototype.slice.call(root.querySelectorAll(selector)); };
    var pane = glass.querySelector('.lp-glass__pane');
    var title = glass.querySelector('strong');
    var steps = list(device, '.lp-glass li');
    var notes = list(stage, '.lp-callouts li');
    var ui = list(device, '.lp-half--ui .lp-part');
    var plan = list(device, '.lp-half--plan .lp-part');
    var moving = ui.concat(plan, steps, notes, pane, title, device);
    var started = 0;
    var taken = -1; // the last row whose steps the column has taken in
    var last = 0;
    var queued = false;

    function together(el) { el.classList.remove('apart'); }
    // The row that holds a height given from the top of the screen. Whatever
    // stands below the screen, as the skills on a phone, belongs to the last one.
    function rowAt(y) {
      var row = 0;
      ui.forEach(function (part, i) { if (part.offsetTop <= y) row = i; });
      return row;
    }
    function stepRow(step) {
      return rowAt(glass.offsetTop + step.offsetTop + step.offsetHeight / 2);
    }
    // The column takes in the steps that have come with the rows up to this one
    function grow(row) {
      taken = row;
      var end = title;
      steps.forEach(function (step) {
        if (stepRow(step) > row) return;
        step.classList.remove('alone');
        end = step;
      });
      pane.style.height = row === ui.length - 1 ? '' : end.offsetTop + end.offsetHeight + 14 + 'px';
    }
    // One after another without pauses: the row stands, its steps are drawn, the
    // column takes them in, the skills beside the row appear
    function arrived(row) {
      together(pane);
      together(title);
      steps.forEach(function (step) {
        if (stepRow(step) !== row) return;
        together(step);
        // The piece of glass shows the same place of the backdrop as the column
        step.style.setProperty('--y', step.offsetTop - 12);
        step.classList.add('alone');
      });
      setTimeout(function () { grow(row); }, DRAW);
      setTimeout(function () { showNotes(row); }, DRAW + GROW);
    }
    function showNotes(row) {
      var top = device.getBoundingClientRect().top;
      notes.forEach(function (note) {
        // 34px down is the dot at the end of the line
        if (rowAt(note.getBoundingClientRect().top - top + 34) <= row) together(note);
      });
      if (row < ui.length - 1) return;
      together(device);
      glass.classList.remove('building');
    }
    // The row is moved by script and not by a CSS transition: Safari on the Mac
    // kept such a transition at its first frame and jumped to the end
    function start(row) {
      var pair = [ui[row], plan[row]];
      var from = null;
      requestAnimationFrame(function move(now) {
        if (from === null) from = now;
        var t = Math.min(1, (now - from) / DOCK);
        if (calm.matches) t = 1;
        pair.forEach(function (part) {
          part.style.setProperty('--away', Math.pow(1 - t, 3).toFixed(4));
          part.style.setProperty('--seen', Math.min(1, t * 2).toFixed(3));
        });
        if (t < 1) { requestAnimationFrame(move); return; }
        pair.forEach(together);
        arrived(row);
      });
    }
    function check() {
      queued = false;
      var top = device.getBoundingClientRect().top;
      // offsetTop ignores transforms, so the place where a row will stand counts
      while (started < ui.length && top + ui[started].offsetTop + ui[started].offsetHeight / 2 < window.innerHeight * 0.88) {
        last = Math.max(performance.now(), last + STEP);
        setTimeout(start, last - performance.now(), started);
        started += 1;
      }
      if (started < ui.length) return;
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    }
    function queue() {
      if (!queued) { queued = true; requestAnimationFrame(check); }
    }

    stage.style.setProperty('--draw', DRAW + 'ms');
    stage.style.setProperty('--grow', GROW + 'ms');
    glass.classList.add('building');
    grow(-1);
    moving.forEach(function (el) { el.classList.add('apart'); });
    calm.addEventListener('change', function () {
      if (!calm.matches) return;
      moving.forEach(together);
      grow(ui.length - 1);
      glass.classList.remove('building');
    });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('resize', function () { grow(taken); });
    // Two frames, so that the first rows are painted apart before they move
    requestAnimationFrame(queue);
  }
})();
