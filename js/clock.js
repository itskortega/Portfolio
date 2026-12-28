/* Chicago time in the sidebar. */
(function () {
  var el = document.querySelector('.clock');
  function tick() {
    el.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(/\s/g, '') + ', ';
  }
  tick(); setInterval(tick, 20000);
})();
