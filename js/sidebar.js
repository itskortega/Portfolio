/* Highlights the section you are reading in the sidebar. */
(function () {
  var links = [].slice.call(document.querySelectorAll('.side__toc a'));
  var now = null, waiting = false;
  function update() {
    waiting = false;
    var line = window.innerHeight * 0.35, at = links[0];
    links.forEach(function (a) {
      var s = document.getElementById(a.getAttribute('href').slice(1));
      if (s && s.getBoundingClientRect().top <= line) at = a;
    });
    if (at === now) return;
    now = at;
    links.forEach(function (a) {
      a.classList.toggle('now', a === at);
      if (a === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function soon() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon);
  update();
})();
