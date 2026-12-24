/* Royal Blue Palace (Missing Piece's "Raabta" Framer template for Muslim weddings, Imran weds Zoya, six events
   9-17 March 2026, Dubai) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (three screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). Follows the link: the names (opening, invitation, closing), the dates on the six cards (each
   keeps its distance from the Nikah: Mehendi 3 days before, Manjha and Sangeet 2, Engagement 1, Walima 5 days after;
   real weekdays instead of the template's "Friday" on every card), the hashtag, the tab title and the countdown
   (counts to the link's date - change in tools\sites\royal-blue-palace.json). No Islamic (Hijri) date on the page.
   Changed in the copy (sites json): RSVP button -> WhatsApp 919714257330 (was a placeholder); "Click to open the map"
   opens Google Maps for the template's venue (was the shop's misspelt address), the Instagram button instagram.com
   (was the shop's home page); the "(c) Missing Piece 2025" line is hidden; neutral tab title without names; head: neutral
   description, no share picture (it was the shop's advert), no og:url or JSON-LD naming the shop, a gold heart as icon.
   Not changed: Bismillah, elders' and parents' names, venues, times, the story, "Things to know", photos. */
window.WL_CONFIG = {
  wedding: '2026-03-12',          // Nikah
  hydrate: true,
  groom: ['Imran'],
  bride: ['Zoya'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Friday, March 9th 2026', '{-3:Day}, {-3:Month} {-3:Do} {-3:YYYY}'],
    ['Friday, March 10th 2026', '{-2:Day}, {-2:Month} {-2:Do} {-2:YYYY}'],
    ['Friday, March 11th 2026', '{-1:Day}, {-1:Month} {-1:Do} {-1:YYYY}'],
    ['Friday, March 12th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['Friday, March 17th 2026', '{5:Day}, {5:Month} {5:Do} {5:YYYY}'],
    ['#abkan', '#{groomTag}Weds{brideTag}'],
    ['#BadriKiDulhania', '#{groomTag}Weds{brideTag}']
  ]
};

// Long names: a name line wider than the screen is set a little smaller so it fits (the big script names are sized
// for the template's short names; e.g. "Rahul Kumar" at 52 px is wider than a 360 px phone).
(function () {
  function fit() {
    var W = window.WL;
    if (!W || !W.active || !(W.groom || W.bride)) return;
    var vw = document.documentElement.clientWidth, room = vw - 16;
    var names = [W.groom, W.bride].filter(Boolean).map(function (n) { return n.toUpperCase(); });
    var els = document.querySelectorAll('.framer-text');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], t = (el.textContent || '').trim().toUpperCase();
      if (!t || t.length > 40 || !names.some(function (n) { return t.indexOf(n) >= 0; })) continue;
      if (el.hasAttribute('data-wl-fit')) el.style.fontSize = '';
      var r = document.createRange();
      r.selectNodeContents(el);
      var w = r.getBoundingClientRect().width;
      if (!w || w <= room) continue;
      el.setAttribute('data-wl-fit', '');
      el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * room / w) + 'px';
    }
  }
  var n = 0, id = setInterval(function () { fit(); if (++n > 25) clearInterval(id); }, 1000);
  window.addEventListener('resize', fit);
})();

// The shop's "Missingpiece" logo painted into five pictures is covered on a canvas copy of each picture (always, like
// the hidden copyright line): the Mercedes' number plate is repainted from its own clean edge and reads "JUST
// MARRIED"; on the black car's bumper, the blue car's bonnet and the palace tower (phone picture: above the arch and
// on two arches; computer picture: the frieze) the logo is covered with paint copied from next to it.
// Numbers are pixels of the original pictures: [copy x, y, w, h -> x, y] / [stretch x, y, w, h -> x, w].
(function () {
  var FIX = {
    'T1dORVl8kMLXNd7ShMJWzCpoHtM.png': [['stretch', 238, 303, 16, 20, 254, 114], ['text', 'JUST MARRIED', 311, 313, 13, '#2a2a24']],
    'O07fRruEj5em3moPWz2blxIGqRI.png': [['copy', 410, 549, 92, 17, 281, 549]],
    '22xXcSSm9sQYXLb74vUWOaNwXY.png': [['copy', 424, 212, 94, 26, 424, 238]],
    'nRmnaYmQ2bBU9tW5cfw8IPRDLw4.png': [['copy', 448, 461, 62, 32, 508, 461], ['copy', 632, 461, 62, 32, 570, 461],
      ['copy', 330, 1098, 172, 36, 330, 1132], ['copy', 640, 1098, 175, 36, 640, 1132]],
    'uBiouh876wupNLU2FX6v6If8tHQ.png': [['copy', 420, 1904, 180, 32, 600, 1904]]
  };
  var made = {};
  function fileOf(src) {
    var m = /([A-Za-z0-9_-]+\.(?:png|jpe?g|webp))(?:\?|$)/.exec(src || '');
    return m && FIX[m[1]] ? m[1] : null;
  }
  function picture(file, src) {
    return made[file] || (made[file] = new Promise(function (ok, no) {
      var im = new Image();
      im.onload = function () {
        var c = document.createElement('canvas');
        c.width = im.naturalWidth; c.height = im.naturalHeight;
        var x = c.getContext('2d');
        x.drawImage(im, 0, 0);
        FIX[file].forEach(function (op) {
          if (op[0] === 'copy') x.drawImage(im, op[1], op[2], op[3], op[4], op[5], op[6], op[3], op[4]);
          else if (op[0] === 'stretch') x.drawImage(im, op[1], op[2], op[3], op[4], op[5], op[2], op[6], op[4]);
          else if (op[0] === 'text') {
            x.font = 'bold ' + op[4] + 'px Arial, Helvetica, sans-serif';
            x.fillStyle = op[5]; x.textAlign = 'center'; x.textBaseline = 'middle';
            x.fillText(op[1], op[2], op[3]);
          }
        });
        c.toBlob(function (b) { if (b) ok(URL.createObjectURL(b)); else no(); }, 'image/png');
      };
      im.onerror = no;
      im.src = src.replace(/\?.*$/, '');
    }));
  }
  function run() {
    var imgs = document.querySelectorAll('img[src]');
    for (var i = 0; i < imgs.length; i++) (function (img) {
      var src = img.getAttribute('src'), file = fileOf(src);
      if (!file || /^blob:/.test(src) || img.__wlBusy) return;
      img.__wlBusy = true;
      img.setAttribute('data-wl-img', '');
      picture(file, src).then(function (u) { img.removeAttribute('srcset'); img.src = u; img.__wlBusy = false; },
        function () { img.__wlBusy = false; });
    })(imgs[i]);
  }
  // Framer puts new picture elements in when the screen size changes, so watch the page for them.
  var due = 0;
  function soon() { if (!due) due = setTimeout(function () { due = 0; run(); }, 150); }
  function start() {
    run();
    new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('load', run);
})();
