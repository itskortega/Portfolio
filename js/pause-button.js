/* Pause/play button for the looping animation on the Harvard Library Search tile.
   Some phones (an iPhone in Low Power Mode, for example) refuse to start videos by themselves.
   There, the video is swapped for an animated picture, which does play.
   Visitors who ask their device for less motion start with it paused. */
document.querySelectorAll('.card-wrap').forEach(function (wrap) {
  var video = wrap.querySelector('video');
  var button = wrap.querySelector('.pause');
  var still = video.getAttribute('poster');
  var moving = video.getAttribute('data-moving') || 'images/tiles/harvard-library-search.webp';
  var picture = null;
  var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function update() {
    button.classList.toggle('is-paused', paused);
    button.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  }
  function usePicture() {
    if (picture) return;
    picture = document.createElement('img');
    picture.alt = video.getAttribute('aria-label');
    picture.style.cssText = video.style.cssText;
    picture.src = paused ? still : moving;
    video.replaceWith(picture);
  }
  function apply() {
    update();
    if (picture) { picture.src = paused ? still : moving; return; }
    if (paused) { video.pause(); return; }
    var started = video.play();
    if (started) started.catch(function (e) { if (e.name === 'NotAllowedError') usePicture(); });
  }
  if (paused) video.removeAttribute('autoplay');
  video.muted = true;
  button.addEventListener('click', function () { paused = !paused; apply(); });
  /* Coming back to the page can leave a video stopped: start it again. */
  window.addEventListener('pageshow', apply);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) apply(); });
  apply();
  button.hidden = false;
});
