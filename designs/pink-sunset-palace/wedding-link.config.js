/* Pink Sunset Palace (Missing Piece's "Raabta 2" Framer template for Muslim weddings, Naeem weds Yalina, Mehendi
   4 Feb 2026 in Goa + five events on 9 March 2026) - what wedding-link.js changes. Copied into the site as
   wedding-link.config.js. Framer pre-renders the page (three screen-size versions) and React takes it over, so texts
   change only after React owns them (hydrate). Follows the link: the names (opening, invitation, closing), the dates on
   the cards (the five on the main day get the link's date; the Mehendi the day before it; the template had it 33 days before), the
   hashtag, the tab title and the countdown (counts to the link's date - change in tools\sites\pink-sunset-palace.json).
   No Islamic (Hijri) date on the page.
   Changed in the copy (sites json): RSVP button -> WhatsApp 919714257330 (was a placeholder); "Click to open the map"
   opens Google Maps for Taj Exotica Resort, Goa (was the shop's home page), the Instagram button instagram.com (was
   the shop's home page); the shop's footer ("(c) Missing Piece 2026 / Get your wedding invite from
   missingpieceinvites.com") is hidden; neutral tab title without names; head: neutral description, no share picture
   (it was the shop's advert), no og:url or JSON-LD naming the shop, a gold heart as icon.
   Not changed: Bismillah, elders' and parents' names, venues, times, the couple's message, "Things to know". */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Nikah and four other events
  hydrate: true,
  groom: ['Naeem'],
  bride: ['Yalina'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Monday, 4th Feb 2026', '{-1:Day}, {-1:Do} {-1:Mon} {-1:YYYY}'],
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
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

// The shop's address "missingpieceinvites.com" painted into three pictures is covered on a canvas copy of each picture
// (always, like the hidden footer lines): in the night sky of the closing picture (phone and computer versions, with the
// shop logo on the path below the couple) and on the round tower of the phone garden picture (with the two logos on the
// side towers). Covered with paint copied from next to it. The faint logos in the garden flowers and on the night
// picture's side walls are left (artwork). Numbers are pixels of the original pictures:
// [copy x, y, w, h -> x, y] / [stretch x, y, w, h -> x, w].
(function () {
  var FIX = {
    'z0aDoWhbHrkZy3vlCeavJxqXns.png': [['copy', 500, 820, 320, 38, 500, 858], ['copy', 498, 1406, 345, 54, 498, 1352]],
    '7UG4mzP82kFUrdlWFyPbEdIqVy0.png': [['copy', 290, 1028, 310, 32, 290, 1060], ['copy', 343, 1496, 212, 30, 343, 1464]],
    'lxBK3jzh6Y5ZMhiwX2Su3x6FOAg.png': [['copy', 184, 679, 296, 46, 184, 724], ['stretch', 148, 531, 14, 26, 30, 112],
      ['stretch', 628, 531, 14, 26, 512, 112]]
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
