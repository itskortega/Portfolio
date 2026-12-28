/* Case studies: highlight the section you are reading, and size the clickable wireframes. */
(function () {
  var links = [].slice.call(document.querySelectorAll('.toc a, .strip a'));
  var strip = document.querySelector('.strip');
  var ids = links.map(function (a) { return a.getAttribute('href').slice(1); }).filter(function (x, i, l) { return l.indexOf(x) === i; });
  var now = null, waiting = false;
  function update() {
    waiting = false;
    var line = window.innerHeight * 0.35, at = ids[0];
    ids.forEach(function (id) { if (document.getElementById(id).getBoundingClientRect().top <= line) at = id; });
    if (at === now) return;
    now = at;
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + at;
      a.classList.toggle('now', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      if (on && a.parentNode === strip && strip.offsetWidth) strip.scrollLeft = a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2;
    });
  }
  function soon() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon);
  update();
  window.addEventListener('message', function (e) {
    var f = document.getElementById('wf');
    if (f && e.source === f.contentWindow && e.data && e.data.type === 'wf-height') f.style.height = e.data.height + 'px';
  });
})();
