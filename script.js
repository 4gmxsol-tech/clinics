(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  // First screen: stagger in as soon as the page is painted.
  var hero = document.querySelectorAll('.hero .reveal');
  hero.forEach(function (el, i) { el.style.transitionDelay = (i * 90) + 'ms'; });
  requestAnimationFrame(function () {
    hero.forEach(function (el) { el.classList.add('in'); });
  });

  // Everything below: reveal as it scrolls in.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  document.querySelectorAll('.reveal:not(.hero .reveal)').forEach(function (el) { io.observe(el); });
})();
