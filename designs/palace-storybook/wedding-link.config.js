/* Palace Storybook (Invifest "Panna" demo, Vivaan & Kavya, 18-20 February 2027, Jaipur) - what wedding-link.js
   changes. Copied into the site as wedding-link.config.js.
   The book is written by its script from one data object (letter by letter, so the page text cannot be changed
   afterwards); a change in tools\sites\palace-storybook.json calls WLV(data) right after that object is made:
   names everywhere (loading screen, cover, family page, closing page, thank-you, hashtag, picture descriptions) and
   the five event pages' weekday and date (Tilak & Sangeet 2 days before the wedding, Mehendi and Bhaat 1 day before,
   Haldi and Wedding on the day).
   The wax seal ("VK", "VIVAAN & KAVYA"), the gold "VK" monogram (loading screen, last page) and the tab icon (the seal)
   have the template's initials painted in: with names in the link they are drawn again on a canvas from the original
   pictures - the letters covered with the wax / cleared, the new initials and names written in the page's fonts.
   Not changed: parents' and family names (Jhunjhunwala, Poddar), venues, times, the couplets, the photos of the
   couple (no names in them). The closing page's call button goes to 9714257330 (sites json); head texts for link
   previews are neutral, the shop's share picture and address are left out (sites json). */
(function () {
  window.WL_CONFIG = {
    wedding: '2027-02-20',          // Haldi + Wedding; Mehendi and Bhaat the day before, Tilak & Sangeet two days before
    groom: ['Vivaan'],
    bride: ['Kavya'],
    rules: [
      ['#VivaanKiKavya', '#{groomTag}Ki{brideTag}'],
      ['18 - 20 February 2027', '{-2:D} - {D} {Month} {YYYY}', '{-2:D} {-2:Month} - {D} {Month} {YYYY}']
    ],
    title: ['{groom} & {bride} | Wedding Invitation', '{groom} & Kavya | Wedding Invitation',
      'Vivaan & {bride} | Wedding Invitation']
  };

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function sfx(d) { return (d % 100 >= 11 && d % 100 <= 13) ? 'th' : (['th', 'st', 'nd', 'rd'][d % 10] || 'th'); }

  // the data object of the book
  window.WLV = function (D) {
    var W = window.WL;
    if (!W || !W.active || !D) return;
    if (W.groom) { D.first = W.groom; if (D.meta) D.meta.loaderA = W.groom; }
    if (W.bride) { D.second = W.bride; if (D.meta) D.meta.loaderB = W.bride; }
    var FILE = /\.(webp|jpe?g|png|svg|gif|mp3|mp4|webm|woff2?|otf|ttf)(\)|\?|$)|^lib:|^https?:|^url\(|^\.?\//i;
    (function walk(o) {
      for (var k in o) {
        if (!Object.prototype.hasOwnProperty.call(o, k) || k === 'slug' || k === 'apiSlug' || k === 'family' ||
          k === 'files' || k === 'layers' || k === 'scenes') continue;
        var v = o[k];
        if (typeof v === 'string') { if (!FILE.test(v)) o[k] = W.t(v); } else if (v && typeof v === 'object') walk(v);
      }
    })(D);
    if (!W.shift) return;
    (D.events || []).forEach(function (e) {
      var m = /^(\d{1,2})(?:st|nd|rd|th) ([A-Za-z]+) (\d{4})$/.exec(e.date || ''), mi = m ? MONTHS.indexOf(m[2]) : -1;
      if (mi < 0) return;
      var x = new Date(Date.UTC(+m[3], mi, +m[1]) + W.shift * 864e5), d = x.getUTCDate();
      e.date = d + sfx(d) + ' ' + MONTHS[x.getUTCMonth()] + ' ' + x.getUTCFullYear();
      e.day = DAYS[x.getUTCDay()];
    });
  };

  // ---------- the seal, the gold monogram and the tab icon with the new initials ----------
  function initial(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }
  function load(src) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
  }
  function fonts() {
    var f = document.fonts;
    if (!f || !f.load) return Promise.resolve();
    var all = Promise.all([f.load('600 120px "Cormorant Garamond"'), f.load('600 20px "Cinzel"')]);
    return Promise.race([all, new Promise(function (ok) { setTimeout(ok, 2500); })]).catch(function () {});
  }
  function rgb(c, k, a) {
    return 'rgba(' + Math.round(Math.min(255, c[0] * k)) + ',' + Math.round(Math.min(255, c[1] * k)) + ',' +
      Math.round(Math.min(255, c[2] * k)) + ',' + (a === undefined ? 1 : a) + ')';
  }
  function median(a) { if (!a.length) return null; a.sort(function (p, q) { return p - q; }); return a[a.length >> 1]; }
  // Paints over a part of the picture with the wax around it: the colour just outside the shape (median per
  // direction) is carried inwards and blended to the average in the middle, with a soft edge. p = shape (2 = oval,
  // 4 = rounded box). Returns the average wax colour.
  function patch(x, cx, cy, rx, ry, p, feather) {
    var R = 1 + feather + 0.1, N = 24, i, k;
    var x0 = Math.max(0, Math.floor(cx - rx * R - 2)), y0 = Math.max(0, Math.floor(cy - ry * R - 2));
    var w = Math.min(x.canvas.width - x0, Math.ceil(2 * rx * R) + 4), h = Math.min(x.canvas.height - y0, Math.ceil(2 * ry * R) + 4);
    var img = x.getImageData(x0, y0, w, h), d = img.data, bins = [];
    for (k = 0; k < N; k++) bins.push([[], [], []]);
    function at(X, Y) {
      var dx = (x0 + X + 0.5 - cx) / rx, dy = (y0 + Y + 0.5 - cy) / ry;
      return { r: Math.pow(Math.pow(Math.abs(dx), p) + Math.pow(Math.abs(dy), p), 1 / p), a: Math.atan2(dy, dx) };
    }
    var X, Y, q, o;
    for (Y = 0; Y < h; Y++) for (X = 0; X < w; X++) {
      q = at(X, Y); o = (Y * w + X) * 4;
      if (q.r < 1 + feather || q.r > R || d[o + 3] < 250) continue;
      k = Math.floor((q.a + Math.PI) / (2 * Math.PI) * N) % N;
      bins[k][0].push(d[o]); bins[k][1].push(d[o + 1]); bins[k][2].push(d[o + 2]);
    }
    var med = [], mean = [0, 0, 0], n = 0;
    for (k = 0; k < N; k++) {
      var c = [median(bins[k][0]), median(bins[k][1]), median(bins[k][2])];
      med.push(c[0] === null ? null : c);
      if (c[0] !== null) { mean[0] += c[0]; mean[1] += c[1]; mean[2] += c[2]; n++; }
    }
    n = n || 1; mean = [mean[0] / n, mean[1] / n, mean[2] / n];
    for (k = 0; k < N; k++) if (!med[k]) med[k] = mean;
    for (Y = 0; Y < h; Y++) for (X = 0; X < w; X++) {
      q = at(X, Y); o = (Y * w + X) * 4;
      if (q.r >= 1 + feather) continue;
      var t = (q.a + Math.PI) / (2 * Math.PI) * N - 0.5, k0 = ((Math.floor(t) % N) + N) % N, k1 = (k0 + 1) % N,
        f = t - Math.floor(t), m = Math.min(1, q.r), wgt = q.r <= 1 ? 1 : 1 - (q.r - 1) / feather;
      wgt = wgt * wgt * (3 - 2 * wgt);
      for (i = 0; i < 3; i++) {
        var v = (med[k0][i] * (1 - f) + med[k1][i] * f) * m + mean[i] * (1 - m);
        d[o + i] = d[o + i] * (1 - wgt) + v * wgt;
      }
    }
    x.putImageData(img, x0, y0);
    return mean;
  }
  // text pressed into wax: dark edge below right, light edge above left, the wax colour on top
  function pressed(x, text, cx, cy, wax, maxW) {
    x.fillStyle = rgb(wax, 0.66, 0.85); x.fillText(text, cx + 1.4, cy + 1.6, maxW);
    x.fillStyle = rgb(wax, 1.22, 0.8); x.fillText(text, cx - 1, cy - 1.1, maxW);
    x.fillStyle = rgb(wax, 0.98); x.fillText(text, cx, cy, maxW);
  }
  // two initials as a monogram: the second a little lower and overlapping, both fitted into a box
  function pair(x, g, b, cx, cy, boxW, boxH, size, draw) {
    var s = size, wg, wb, ov, total;
    for (var i = 0; i < 2; i++) {
      x.font = '600 ' + s + 'px "Cormorant Garamond", Georgia, serif';
      wg = x.measureText(g).width; wb = x.measureText(b).width; ov = 0.2 * Math.min(wg, wb); total = wg + wb - ov;
      var k = Math.min(boxW / total, boxH / (0.68 * s));
      if (k < 1) s = Math.floor(s * k); else break;
    }
    var left = cx - total / 2, base = cy + 0.32 * s;
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    draw(g, left, base - 0.05 * s);
    draw(b, left + wg - ov, base + 0.05 * s);
  }

  function drawSeal(img, g, b, G, B) {
    var c = document.createElement('canvas'), x;
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    var S = c.width / 394;                                   // the picture is 394 x 428
    var wax = patch(x, 199 * S, 192 * S, 84 * S, 82 * S, 2, 0.08);       // the painted VK and its vine
    patch(x, 196 * S, 327 * S, 92 * S, 10 * S, 4, 0.15);                // "VIVAAN & KAVYA"
    x.save(); x.scale(S, S);
    pair(x, g, b, 194, 189, 132, 116, 136, function (t, px, py) { pressed(x, t, px, py, wax); });
    x.textAlign = 'center';
    x.font = '600 14px Cinzel, Georgia, serif';
    try { x.letterSpacing = '2px'; } catch (e) { /* older browser */ }
    pressed(x, G + ' & ' + B, 197, 332, wax, 176);
    x.restore();
    return c.toDataURL('image/png');
  }

  function drawLogo(img, g, b) {
    var c = document.createElement('canvas'), x;
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    var W = c.width, H = c.height, S = W / 520;              // the picture is 520 x 350
    // the painted VK with its vine is one shape inside the ring, not joined to the ring or its leaves: clear it
    var im = x.getImageData(0, 0, W, H), d = im.data, lab = new Int32Array(W * H), n = 0, i, best = [];
    for (i = 0; i < W * H; i++) {
      if (lab[i] || d[i * 4 + 3] <= 12) continue;
      n++; lab[i] = n;
      var st = [i], px = [], minx = W, maxx = 0, miny = H, maxy = 0;
      while (st.length) {
        var p = st.pop(), X = p % W, Y = (p / W) | 0;
        px.push(p);
        if (X < minx) minx = X; if (X > maxx) maxx = X; if (Y < miny) miny = Y; if (Y > maxy) maxy = Y;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var qx = X + dx, qy = Y + dy, q = qy * W + qx;
          if (qx < 0 || qy < 0 || qx >= W || qy >= H || lab[q] || d[q * 4 + 3] <= 12) continue;
          lab[q] = n; st.push(q);
        }
      }
      if (px.length > 500 && minx > 150 * S && maxx < 360 * S && miny > 70 * S && maxy < 270 * S) best = best.concat(px);
    }
    best.forEach(function (p) {
      var X = p % W, Y = (p / W) | 0;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) {
        var qx = X + dx, qy = Y + dy;
        if (qx >= 0 && qy >= 0 && qx < W && qy < H) d[(qy * W + qx) * 4 + 3] = 0;
      }
    });
    x.putImageData(im, 0, 0);
    x.save(); x.scale(S, S);
    var gold = x.createLinearGradient(0, 95, 0, 250);
    gold.addColorStop(0, '#e9c46f'); gold.addColorStop(0.5, '#c28c31'); gold.addColorStop(1, '#8f5f1d');
    pair(x, g, b, 252, 172, 172, 150, 200, function (t, px, py) {
      x.shadowColor = 'rgba(70,40,5,.35)'; x.shadowBlur = 3; x.shadowOffsetY = 2;
      x.fillStyle = gold; x.fillText(t, px, py);
      x.shadowColor = 'transparent'; x.lineWidth = 1; x.strokeStyle = 'rgba(120,75,20,.55)'; x.strokeText(t, px, py);
    });
    x.restore();
    return c.toDataURL('image/png');
  }

  function pictures() {
    var W = window.WL;
    if (!W || !(W.groom || W.bride)) return;
    var g = initial(W.groom || 'Vivaan'), b = initial(W.bride || 'Kavya');
    var G = (W.groom || 'Vivaan').toUpperCase(), B = (W.bride || 'Kavya').toUpperCase();
    fonts().then(function () {
      return Promise.all([load('./assets/seal-vk-v1.webp'), load('./assets/logo-vk-gold-v1.webp')]);
    }).then(function (p) {
      var seal = drawSeal(p[0], g, b, G, B), logo = drawLogo(p[1], g, b);
      window.WL_PICS = { seal: seal, logo: logo };
      var st = document.createElement('style');
      st.setAttribute('data-wedding-link', '');
      st.textContent =
        'img[src$="seal-vk-v1.webp"]{object-position:-99999px 0!important;background:url("' + seal +
        '") center/contain no-repeat!important}' +
        'img[src$="logo-vk-gold-v1.webp"]{object-position:-99999px 0!important;background:url("' + logo +
        '") center/contain no-repeat!important}' +
        '.rp-ld-mark{-webkit-mask-image:url("' + logo + '")!important;mask-image:url("' + logo + '")!important}';
      document.head.appendChild(st);
      var l = document.querySelector('link[rel="icon"]');
      if (l) { l.setAttribute('href', seal); l.setAttribute('type', 'image/png'); }
    }).catch(function () { /* the template pictures stay */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(pictures, 0); });
  else setTimeout(pictures, 0);
})();
