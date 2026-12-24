/* Paithani Silk (Invifest "Paithani" demo, Sarang & Ketaki, 6-7 February 2027, Ambrai Wada, Pune) - what
   wedding-link.js changes. Copied into the site as wedding-link.config.js.
   The page is written by its script from one data object; a change in tools\sites\paithani-silk.json calls WLV(data)
   right after that object is made: names everywhere (loading screen, invitation, families, story, picture
   descriptions, RSVP, footer, hashtag) and every date moved by the same number of days with its weekday (scratch
   card, countdown, story, the two celebrations, Mehendi and Haldi, RSVP "reply by", the "Sangeet on Saturday evening /
   blessings on Sunday morning" line).
   The blush wax seal (cover, RSVP thank-you, footer, tab icon) and the maroon "SK" monogram (hero wreath, menu,
   scratch card) have the template's initials painted in: with names in the link they are drawn again on a canvas -
   the seal's letters covered with its own wax and the new initials pressed in, the monogram drawn new in maroon and
   gold with a gold vine. The scratch card waits for the new monogram (a change in the sites json).
   Not changed: surnames and parents (Gokhale, Ranade), venue, times, the story's texts and the drawings of the demo
   couple, the weather notes ("February in Pune").
   RSVP: the template's demo mode sent nothing; WLRSVP (below, called by a change in the sites json) opens WhatsApp to
   919714257330 with the guest's answers (not tested - owner's rule). The shop's e-mail button is a WhatsApp button to
   919714257330 (sites json). Head texts for link previews are neutral, the shop's share picture and address left out. */
(function () {
  window.WL_CONFIG = {
    wedding: '2027-02-07',          // Wedding Ceremony (countdown 2027-02-07 11:30 IST); Sangeet the day before
    groom: ['Sarang'],
    bride: ['Ketaki'],
    rules: [
      ['#SarangWedsKetaki', '#{groomTag}Weds{brideTag}'],
      ['on Saturday evening', 'on {-1:Day} evening'],
      ['on Sunday morning', 'on {Day} morning']
    ],
    title: ['{groom} & {bride} | Wedding Invitation', '{groom} & Ketaki | Wedding Invitation',
      'Sarang & {bride} | Wedding Invitation']
  };

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // "Sunday, February 7, 2027" / "February 6, 2027" -> moved by the link's days, weekday recomputed
  var DATE = /\b(?:(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), )?(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})\b/g;
  function move(s, shift) {
    return s.replace(DATE, function (all, wd, mon, d, y) {
      var x = new Date(Date.UTC(+y, MONTHS.indexOf(mon), +d) + shift * 864e5);
      return (wd ? DAYS[x.getUTCDay()] + ', ' : '') + MONTHS[x.getUTCMonth()] + ' ' + x.getUTCDate() + ', ' +
        x.getUTCFullYear();
    });
  }

  window.WLV = function (D) {
    var W = window.WL;
    if (!W || !W.active || !D) return;
    var FILE = /\.(webp|jpe?g|png|svg|gif|mp3|mp4|webm|woff2?|otf|ttf)(\)|\?|$)|^lib:|^https?:|^url\(|^\.?\//i;
    (function walk(o) {
      for (var k in o) {
        if (!Object.prototype.hasOwnProperty.call(o, k)) continue;
        var v = o[k];
        if ((k === 'slug' || k === 'apiSlug' || k === 'family') && typeof v === 'string') continue;
        if (typeof v === 'string') {
          if (!FILE.test(v)) { v = W.t(v); if (W.shift) v = move(v, W.shift); o[k] = v; }
        } else if (v && typeof v === 'object') walk(v);
      }
    })(D);
    if (!W.shift) return;
    var w = new Date(Date.parse(W.date + 'T00:00:00Z'));
    if (D.date) {
      D.date.day = DAYS[w.getUTCDay()];
      D.date.num = String(w.getUTCDate());
      D.date.month = MONTHS[w.getUTCMonth()];
      D.date.year = String(w.getUTCFullYear());
      if (typeof D.date.at === 'string') D.date.at = W.d(D.date.at);
    }
    // a celebration's weekday follows its (already moved) date
    ((D.events && D.events.items) || []).forEach(function (e) {
      var m = /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(e.date || ''), mi = m ? MONTHS.indexOf(m[1]) : -1;
      if (mi >= 0 && e.day) e.day = DAYS[new Date(Date.UTC(+m[3], mi, +m[2])).getUTCDay()];
    });
  };

  // The RSVP card's answers as a WhatsApp message (the template's demo mode sent them nowhere).
  window.WLRSVP = function (f, couple) {
    try {
      var lines = ['RSVP' + (couple ? ' - ' + couple + ' wedding' : ''), 'Name: ' + (f.name || ''),
        'Attending: ' + (f.attending || '')];
      if (f.attending === 'Yes') {
        if (f.guest_count) lines.push('Guests: ' + f.guest_count);
        if (f.events && f.events.length) lines.push('Celebrations: ' + [].concat(f.events).join(', '));
        if (f.food) lines.push('Food: ' + f.food);
        if (f.dietary) lines.push('Allergies / notes: ' + f.dietary);
        if (f.accommodation_info) lines.push('Room: ' + f.accommodation_info);
        var fun = f.fun || {};
        for (var q in fun) if (Object.prototype.hasOwnProperty.call(fun, q) && fun[q]) lines.push(q + ' ' + fun[q]);
      }
      if (f.phone) lines.push('Phone: ' + f.phone);
      if (f.message) lines.push('Wishes: ' + f.message);
      window.open('https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    } catch (e) { /* the card still thanks the guest */ }
  };

  // ---------- the seal, the monogram and the tab icon with the new initials ----------
  function initial(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }
  function load(src) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
  }
  function fonts() {
    var f = document.fonts;
    if (!f || !f.load) return Promise.resolve();
    var all = Promise.all([f.load('600 120px "Cormorant Garamond"'), f.load('500 20px "Cinzel"')]);
    return Promise.race([all, new Promise(function (ok) { setTimeout(ok, 2500); })]).catch(function () {});
  }
  function rgb(c, k, a) {
    return 'rgba(' + Math.round(Math.min(255, c[0] * k)) + ',' + Math.round(Math.min(255, c[1] * k)) + ',' +
      Math.round(Math.min(255, c[2] * k)) + ',' + (a === undefined ? 1 : a) + ')';
  }
  function median(a) { if (!a.length) return null; a.sort(function (p, q) { return p - q; }); return a[a.length >> 1]; }
  // Paints over a round part of the picture with the wax around it (median colour per direction carried inwards,
  // blended to the average in the middle, soft edge). Returns the average wax colour.
  function patch(x, cx, cy, rx, ry, feather) {
    var R = 1 + feather + 0.1, N = 32, i, k;
    var x0 = Math.max(0, Math.floor(cx - rx * R - 2)), y0 = Math.max(0, Math.floor(cy - ry * R - 2));
    var w = Math.min(x.canvas.width - x0, Math.ceil(2 * rx * R) + 4), h = Math.min(x.canvas.height - y0, Math.ceil(2 * ry * R) + 4);
    var img = x.getImageData(x0, y0, w, h), d = img.data, bins = [];
    for (k = 0; k < N; k++) bins.push([[], [], []]);
    function at(X, Y) {
      var dx = (x0 + X + 0.5 - cx) / rx, dy = (y0 + Y + 0.5 - cy) / ry;
      return { r: Math.sqrt(dx * dx + dy * dy), a: Math.atan2(dy, dx) };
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
  // two initials as a monogram: the second a little lower and overlapping, both fitted into a box
  function pair(x, g, b, cx, cy, boxW, boxH, size, draw) {
    var s = size, wg, wb, ov, total;
    for (var i = 0; i < 3; i++) {
      x.font = '600 ' + s + 'px "Cormorant Garamond", Georgia, serif';
      wg = x.measureText(g).width; wb = x.measureText(b).width; ov = 0.16 * Math.min(wg, wb); total = wg + wb - ov;
      var k = Math.min(boxW / total, boxH / (0.7 * s));
      if (k < 1) s = Math.floor(s * k); else break;
    }
    var left = cx - total / 2, base = cy + 0.33 * s;
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    draw(g, left, base - 0.06 * s, s);
    draw(b, left + wg - ov, base + 0.06 * s, s);
    return { left: left, right: left + total, top: base - 0.76 * s, bottom: base + 0.06 * s, size: s };
  }
  // a thin gold vine with leaves across a box (as in the painted monogram)
  function vine(x, x0, y0, x1, y1, gold) {
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
    var c1 = [mx + nx * len * 0.12 - (x1 - x0) * 0.18, my + ny * len * 0.12 - (y1 - y0) * 0.18],
      c2 = [mx - nx * len * 0.12 + (x1 - x0) * 0.18, my - ny * len * 0.12 + (y1 - y0) * 0.18];
    x.save();
    x.strokeStyle = gold; x.fillStyle = gold; x.lineCap = 'round';
    x.lineWidth = Math.max(2, len / 120);
    x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], x1, y1); x.stroke();
    function pt(t) {
      var u = 1 - t;
      return [u * u * u * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x1,
        u * u * u * y0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * y1];
    }
    [[0.06, -1], [0.1, 1], [0.48, -1], [0.55, 1], [0.9, -1], [0.95, 1]].forEach(function (L) {
      var p = pt(L[0]), q = pt(L[0] + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + L[1] * 0.9,
        r = len * 0.055;
      x.save(); x.translate(p[0], p[1]); x.rotate(ang);
      x.beginPath(); x.moveTo(0, 0);
      x.quadraticCurveTo(r * 0.9, -r * 0.55, r * 2, 0); x.quadraticCurveTo(r * 0.9, r * 0.55, 0, 0);
      x.fill(); x.restore();
    });
    x.restore();
  }

  function drawSeal(img, g, b) {
    var c = document.createElement('canvas'), x;
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    var S = c.width / 520;                                   // the picture is 520 x 527
    var wax = patch(x, 257 * S, 260 * S, 132 * S, 132 * S, 0.06);   // the painted SK and its vine
    x.save(); x.scale(S, S);
    pair(x, g, b, 256, 262, 250, 215, 250, function (t, px, py) {
      x.fillStyle = rgb(wax, 0.62, 0.9); x.fillText(t, px + 2.6, py + 3);
      x.fillStyle = rgb(wax, 1.25, 0.9); x.fillText(t, px - 1.8, py - 2);
      x.fillStyle = rgb(wax, 1.03); x.fillText(t, px, py);
    });
    x.restore();
    return c.toDataURL('image/png');
  }

  function drawMono(W, H, g, b) {
    var c = document.createElement('canvas'), x;
    c.width = W; c.height = H;                               // the same size as the painted one (520 x 401)
    x = c.getContext('2d');
    var S = W / 520;
    x.scale(S, S);
    var gold = x.createLinearGradient(0, 0, 520, 401);
    gold.addColorStop(0, '#f0d58c'); gold.addColorStop(0.5, '#c99a45'); gold.addColorStop(1, '#a5752c');
    var maroon = x.createLinearGradient(0, 40, 0, 380);
    maroon.addColorStop(0, '#8c2230'); maroon.addColorStop(1, '#6a1622');
    var box = pair(x, g, b, 260, 205, 480, 380, 430, function (t, px, py) {
      x.lineJoin = 'round';
      x.lineWidth = 9; x.strokeStyle = gold; x.strokeText(t, px, py);
      x.lineWidth = 4; x.strokeStyle = '#5c1019'; x.strokeText(t, px, py);
      x.fillStyle = maroon; x.fillText(t, px, py);
      x.lineWidth = 1.2; x.strokeStyle = 'rgba(233,196,111,.85)'; x.strokeText(t, px, py);
    });
    vine(x, box.left + 0.04 * (box.right - box.left), box.bottom - 0.25 * (box.bottom - box.top),
      box.right - 0.06 * (box.right - box.left), box.top + 0.2 * (box.bottom - box.top), gold);
    return c.toDataURL('image/png');
  }

  var ready = null, MONO = 'sk-monogram-v1.webp';
  function pictures() {
    var W = window.WL;
    if (!W || !(W.groom || W.bride)) return null;
    if (ready) return ready;
    var g = initial(W.groom || 'Sarang'), b = initial(W.bride || 'Ketaki');
    ready = fonts().then(function () {
      return load('./assets/art/sk-seal-v1.webp');
    }).then(function (seal) {
      var s = drawSeal(seal, g, b), m = drawMono(520, 401, g, b);
      window.WL_PICS = { seal: s, mono: m };
      var st = document.createElement('style');
      st.setAttribute('data-wedding-link', '');
      st.textContent =
        'img[src$="sk-seal-v1.webp"]{object-position:-99999px 0!important;background:url("' + s +
        '") center/contain no-repeat!important}' +
        'img[src$="' + MONO + '"]{object-position:-99999px 0!important;background:url("' + m +
        '") center/contain no-repeat!important}' +
        '.mono-glint{-webkit-mask-image:url("' + m + '")!important;mask-image:url("' + m + '")!important}';
      document.head.appendChild(st);
      var l = document.querySelector('link[rel="icon"]');
      if (l) { l.setAttribute('href', s); l.setAttribute('type', 'image/png'); }
      return window.WL_PICS;
    }).catch(function () { return null; });
    return ready;
  }
  // the scratch card draws the monogram on its canvas: it asks here first (a change in the sites json)
  window.WLIMG = function (src, use) {
    var p = /sk-monogram-v1\.webp$/.test(src || '') ? pictures() : null;
    if (!p) { use(src); return; }
    p.then(function (r) { use(r ? r.mono : src); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(pictures, 0); });
  else setTimeout(pictures, 0);
})();
