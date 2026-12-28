/* The object grid on the About page: point at, tap or tab to an object to read its caption.
   To change a caption, edit the text below. Each line is ['title', 'caption']. */
var captions = [
['Kelly in eight objects', 'Point at an object to read about it.'],
['I love to sing', 'My main hobby, and what you’ll catch me doing every moment of the day. I love pop, funk, jazz, indie, musical theatre, rock! My favorite artists to sing right now are Remi Wolf, Stevie Wonder, and Lake Street Dive.'],
['35mm film camera', 'I am an amateur film photographer. I enjoy taking photos, especially when I travel. I love the timeless look. It’s always a surprise to see how it turned out, and it makes me appreciate every shot. Keep scrolling to see a few of my favorites!'],
['Orchid', 'My favorite flower, what else can I say?'],
['Tea', 'I do not drink coffee, but I do love tea. My favorite is masala chai.'],
['¿Dónde están los ladrones?', 'My favorite album of all time is Shakira’s 1998 Dónde Están los Ladrones. It’s a true no-skip album. It’s raw, confessional, theatrical. My favorite song from the album is Si Te Vas.'],
['Interior design', 'I love and am deeply inspired by beautiful things, and one way I live this out is by decorating my home. It’s taken me a long time, and it’s a never-ending project, but I wouldn’t have it any other way.'],
['Chicago', 'One of my favorite cities in the world. I lived there for two years, and after moving to Ann Arbor for graduate school, I miss it every day (but I will be moving back soon!). I value community, walkable cities, beach days, public transportation, beautiful buildings—all things that I found in Chicago.'],
['Art by Ramisha Sattar', 'One of my favorite artists right now (and also Chappell Roan’s creative director?!). She’s a mixed media artist who beautifully blends her culture with collage style art, and I am inspired. @mishaspice'] ];
(function () {
  var grid = document.querySelector('.obj');
  var items = [].slice.call(grid.querySelectorAll('.ob'));
  var title = document.getElementById('obj-title');
  var text = document.getElementById('obj-text');
  var count = document.getElementById('obj-count');
  var start = text.innerHTML;
  function show(n) {
    items.forEach(function (el, k) { el.classList.toggle('on', k + 1 === n); });
    title.textContent = captions[n][0];
    if (n) { text.textContent = captions[n][1]; } else { text.innerHTML = start; }
    count.textContent = n ? n + ' of 8' : '8 items';
  }
  items.forEach(function (el, k) {
    ['mouseenter', 'focus', 'click'].forEach(function (e) { el.addEventListener(e, function () { show(k + 1); }); });
  });
  grid.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') show(0); });
})();
