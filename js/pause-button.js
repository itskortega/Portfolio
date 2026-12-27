/* Pause/play button for the looping animation on the Harvard Library Search card.
   Visitors who ask their device for less motion start with it paused. */
document.querySelectorAll('.card-wrap').forEach(function (wrap) {
  var video = wrap.querySelector('video');
  var button = wrap.querySelector('.pause');
  function update() {
    button.classList.toggle('is-paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play animation' : 'Pause animation');
  }
  button.addEventListener('click', function () {
    if (video.paused) { video.play().catch(update); } else { video.pause(); }
  });
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }
  update();
  button.hidden = false;
});
