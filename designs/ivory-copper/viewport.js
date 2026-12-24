/* Stable viewport: all invitation vh units use this measurement via Vite's CSS transform.
   Height-only changes on touch devices are browser chrome/keyboard changes, not a new layout. */
(function () {
  var root = document.documentElement;
  var width = 0;
  var height = 0;
  var locked = false;
  var timer;
  var touch = matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  function keyboardOpen() {
    var active = document.activeElement;
    return active && (active.matches('input, textarea, [contenteditable="true"]'));
  }
  function measure(force) {
    var nextWidth = window.innerWidth;
    if (touch && keyboardOpen() && height) return;
    if (touch && locked && !force && Math.abs(nextWidth - width) < 2) return;
    width = nextWidth;
    height = Math.round(window.visualViewport ? Math.min(window.innerHeight, window.visualViewport.height) : window.innerHeight);
    if (!height) return;
    var predicates = [];
    [620, 640, 650, 700, 720, 760, 780].forEach(function (limit) {
      if (height <= limit) predicates.push('max-height:' + limit + 'px');
    });
    [['max',3,4],['max',3,5],['min',601,1000],['min',3001,4000]].forEach(function (ratio) {
      if (ratio[0] === 'max' ? width / height <= ratio[1] / ratio[2] : width / height >= ratio[1] / ratio[2]) predicates.push(ratio[0] + '-aspect-ratio:' + ratio[1] + '/' + ratio[2]);
    });
    predicates.push('orientation:' + (width > height ? 'landscape' : 'portrait'));
    root.setAttribute('data-viewport', predicates.join(' '));
    root.style.setProperty('--app-height', height + 'px');
    root.style.setProperty('--app-vh', height / 100 + 'px');
  }
  root.classList.add('is-loading');
  measure(true);
  // The first measurement is retained while assets load as well as while scrolling.
  locked = true;
  window.lockAppHeight = function () { if (!locked) { measure(true); locked = true; } };
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { measure(false); }, 180);
  });
  function rotate() {
    clearTimeout(timer);
    timer = setTimeout(function () { measure(true); }, 300);
  }
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', rotate);
  else window.addEventListener('orientationchange', rotate);
  window.addEventListener('pageshow', function () { measure(false); });
})();

