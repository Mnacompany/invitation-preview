/* Vrindavan Paintings (Invifest "Vrindavan" demo, Krutarth & Harsiddhi, 12-14 July 2026, Shree Someshwar Mahadev
   Bhavan, Vadodara) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Nearly every detail of this design is painted into 8 pictures. With names or a date in the link the six pictures
   that carry names or dates are drawn again on a canvas: the painted words are covered with the paper around them
   (rows of the same picture copied over, so the paper's stripes go on) and written again in the same place, size
   and colour:
     - opening picture 1 (Ganesh, Krishna): the couple's names; the date line (the template's picture said
       "6th & 7th July, 2026 · Surat", the page 12-14 July, Vadodara: the link version writes the page's three days,
       moved with the link's date, and Vadodara); the hashtag;
     - opening picture 2 (Shiva): the bride's and the groom's first names (the surnames Trivedi and Joshi stay, like
       the parents' lines); the hashtag;
     - the four event cards: the weekday in Hindi, the day and the month/year (Shubh Aagman and Raas Sangeet two
       days before the wedding, Haldi Khela the day before, Mangal Fera on the day); Shubh Aagman's line
       "festivities of Harsiddhi and Krutarth".
   Text of the page: names (envelope screen, loading screen, closing, picture descriptions), the hashtag, the
   dates (loading screen, scratch card, closing, event-card descriptions) and the countdown (counts to the link's
   wedding day; the template counted to 7 July). The tab icon (the "JH" monogram) is drawn with the new initials.
   Not changed: the parents, grandparents and families (picture 2, poem, "sharing the joy"), times, venue, map,
   the song. No form, RSVP or contact number in this design. The pictures use Tinos (the Times New Roman shape of
   the painted text), Noto Serif Devanagari (weekdays) from Google Fonts and the page's own Great Vibes. */
(function () {
  window.WL_CONFIG = {
    wedding: '2026-07-14',          // Mangal Fera; Shubh Aagman and Raas Sangeet on the 12th, Haldi Khela on the 13th
    groom: ['Krutarth'],
    bride: ['Harsiddhi'],
    rules: [
      ['#KruSiddhiKiJodi', '#{groomTag}{brideTag}KiJodi'],
      ['Sunday 12th July 2026', '{-2:Day} {-2:Do} {-2:Month} {-2:YYYY}'],
      ['Monday 13th July 2026', '{-1:Day} {-1:Do} {-1:Month} {-1:YYYY}'],
      ['Tuesday 14th July 2026', '{Day} {Do} {Month} {YYYY}'],
      ['14th July 2026', '{Do} {Month} {YYYY}'],
      ['12 \u2013 14 July 2026', '{-2:D} \u2013 {D} {Month} {YYYY}', '{-2:D} {-2:Mon} \u2013 {D} {Mon} {YYYY}']
    ],
    title: ['{groom} & {bride} - Wedding Invitation', '{groom} & Harsiddhi - Wedding Invitation',
      'Krutarth & {bride} - Wedding Invitation', 'Wedding Invitation | {D} {Month} {YYYY}']
  };

  var W = null;   // window.WL, made by wedding-link.js after this file
  var A = './assets/';
  var PICS = ['top1-ganesh-181bc4e2.png', 'top2-shiva-cad08729.png', 'ev1-shubh-aagman-1ffbb1f0.png',
    'ev2-raas-sangeet-f8175d44.png', 'ev3-haldi-khela-05f8f146.png', 'ev4-mangal-fera-55a57e81.png'];
  var SERIF = 'Tinos,"Times New Roman",Times,serif', DEVA = '"Noto Serif Devanagari","Nirmala UI",Mangal,serif',
    SCRIPT = '"Great Vibes",cursive';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var VAR = ['\u0930\u0935\u093f\u0935\u093e\u0930', '\u0938\u094b\u092e\u0935\u093e\u0930',
    '\u092e\u0902\u0917\u0932\u0935\u093e\u0930', '\u092c\u0941\u0927\u0935\u093e\u0930',
    '\u0917\u0941\u0930\u0941\u0935\u093e\u0930', '\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930',
    '\u0936\u0928\u093f\u0935\u093e\u0930'];          // Sunday ... Saturday in Hindi

  function day(off) {               // the template day 14 July 2026 moved by the link, plus off days (UTC)
    var s = (window.WL && WL.shift) || 0;
    return new Date(Date.UTC(2026, 6, 14 + s + off));
  }
  function ord(n) { var t = n % 100; return (t > 10 && t < 14) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'; }
  function first(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }
  function tag(s) { return String(s).replace(/[^\p{L}\p{N}]+/gu, ''); }

  function load(src) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
  }
  function fonts() {
    var f = document.fonts;
    if (!f || !f.load) return Promise.resolve();
    var all = Promise.all([f.load('italic 60px Tinos', '12th'), f.load('60px Tinos', 'July'),
      f.load('500 40px "Noto Serif Devanagari"', VAR[0]), f.load('60px "Great Vibes"', 'Ab')]);
    return Promise.race([all, new Promise(function (ok) { setTimeout(ok, 4000); })]).catch(function () {});
  }

  // ---------- painting ----------
  // the colour of the painted words in a box
  function inkColour(x, b) {
    var d = x.getImageData(b[0], b[1], b[2] - b[0], b[3] - b[1]).data, s = [0, 0, 0], n = 0;
    for (var i = 0; i < d.length; i += 4) {
      if (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2] < 115 && d[i] > d[i + 1] + 25) {
        s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++;
      }
    }
    if (!n) return 'rgb(122,30,42)';
    return 'rgb(' + Math.round(s[0] / n) + ',' + Math.round(s[1] / n) + ',' + Math.round(s[2] / n) + ')';
  }
  // Covers a box with paper: a plain band of rows (same columns, found near the box) repeated over it, mirrored at
  // every repeat, with soft edges.
  function cover(x, b) {
    var x0 = b[0] - 11, y0 = b[1] - 9, x1 = b[2] + 11, y1 = b[3] + 9, w = x1 - x0, h = y1 - y0, BH = 14, F = 6;
    var H = x.canvas.height, top = Math.max(0, y0 - 170), bottom = Math.min(H, y1 + 170);
    var all = x.getImageData(x0, top, w, bottom - top), d = all.data, best = null, bestScore = 1e15, y, yy, X, o;
    for (y = top; y + BH <= bottom; y += 2) {
      if (y + BH > y0 - 2 && y < y1 + 2) continue;
      var sum = [0, 0, 0], cnt = 0, score = 0;
      for (yy = y; yy < y + BH; yy += 2) for (X = 0; X < w; X += 2) {
        o = ((yy - top) * w + X) * 4; sum[0] += d[o]; sum[1] += d[o + 1]; sum[2] += d[o + 2]; cnt++;
      }
      var m = [sum[0] / cnt, sum[1] / cnt, sum[2] / cnt];
      for (yy = y; yy < y + BH; yy++) for (X = 0; X < w; X++) {
        o = ((yy - top) * w + X) * 4;
        var dv = Math.abs(d[o] - m[0]) + Math.abs(d[o + 1] - m[1]) + Math.abs(d[o + 2] - m[2]);
        if (dv > 45) score += dv;
      }
      score += Math.abs(y - y0) * 2;          // nearer is better
      if (score < bestScore) { bestScore = score; best = y; }
    }
    if (best === null) return;
    var img = x.getImageData(x0, y0, w, h), t = img.data;
    for (y = 0; y < h; y++) {
      var k = y % (2 * BH), sy = best + (k < BH ? k : 2 * BH - 1 - k) - top;
      for (X = 0; X < w; X++) {
        var e = Math.min(X, w - 1 - X, y, h - 1 - y), a = Math.min(1, e / F);
        a = a * a * (3 - 2 * a);
        var o2 = (y * w + X) * 4, os = (sy * w + X) * 4;
        for (var c = 0; c < 3; c++) t[o2 + c] = t[o2 + c] * (1 - a) + d[os + c] * a;
      }
    }
    x.putImageData(img, x0, y0);
  }
  function box(x, txt, font, size) {
    x.font = font.replace('#', size);
    var m = x.measureText(txt);
    var l = m.actualBoundingBoxLeft || 0, r = m.actualBoundingBoxRight || m.width;
    return { l: l, r: r, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: l + r };
  }
  // Writes txt where tmpl was painted (b = its box [x0, y0, x1, y1]): same width as tmpl (or same height with
  // byHeight), same top; left or centre; never wider than max.
  function like(x, tmpl, txt, font, b, align, colour, max, byHeight) {
    var m = box(x, tmpl, font, 100);
    var size = byHeight ? 100 * (b[3] - b[1]) / (m.a + m.d) : 100 * (b[2] - b[0]) / m.w;
    var base = b[1] + m.a * size / 100;
    var n = box(x, txt, font, size);
    if (max && n.w > max) { size *= max / n.w; n = box(x, txt, font, size); }
    var px = align === 'left' ? b[0] + n.l : (b[0] + b[2]) / 2 - (n.r - n.l) / 2;
    x.fillStyle = colour; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.fillText(txt, px, base);
  }
  // "12th": digits and a raised ordinal; size from the digits' height (dh), baseline at base.
  function dayNum(x, n, font, dh, supTop, cx, base, align, colour) {
    var m = box(x, '12', font, 100), size = 100 * dh / m.a, ds = String(n), sup = ord(n);
    var a = box(x, ds, font, size), ss = size * 0.48, s = box(x, sup, font, ss), gap = size * 0.12;
    var total = a.w + gap + s.w, left = align === 'left' ? cx : cx - total / 2;
    x.fillStyle = colour; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.font = font.replace('#', size); x.fillText(ds, left + a.l, base);
    x.font = font.replace('#', ss); x.fillText(sup, left + a.w + gap + s.l, supTop + s.a);
  }
  function dateBlock(x, c) {
    var dt = day(c.off), mon = MONTHS[dt.getUTCMonth()] + ', ' + dt.getUTCFullYear();
    var col = inkColour(x, c.num);
    [c.wk, c.num, c.mon].forEach(function (b) { cover(x, b); });
    like(x, c.wkT, VAR[dt.getUTCDay()], '500 #px ' + DEVA, c.wk, c.align, col, 0, true);
    var cx = c.align === 'left' ? c.num[0] : (c.num[0] + c.num[2]) / 2;
    dayNum(x, dt.getUTCDate(), 'italic 400 #px ' + SERIF, c.num[3] - c.num[1] - c.supD, c.num[1], cx, c.num[3],
      c.align, col);
    var m = box(x, '2026', '400 #px ' + SERIF, 100), size = 100 * (c.mon[3] - c.mon[1] - c.monD) / m.a;
    var n = box(x, mon, '400 #px ' + SERIF, size);
    x.fillText(mon, c.align === 'left' ? c.mon[0] + n.l : (c.mon[0] + c.mon[2]) / 2 - (n.r - n.l) / 2, c.mon[3] - c.monD);
  }

  // Boxes of the painted words, measured on the pictures (941 x 1672).
  var CARDS = {
    'ev1-shubh-aagman-1ffbb1f0.png': { off: -2, align: 'left', wkT: VAR[0], wk: [112, 420, 202, 453],
      num: [110, 469, 215, 526], supD: 4, mon: [110, 541, 242, 570], monD: 7 },
    'ev2-raas-sangeet-f8175d44.png': { off: -2, align: 'center', wkT: VAR[0], wk: [428, 562, 512, 593],
      num: [421, 609, 519, 662], supD: 1, mon: [405, 679, 537, 708], monD: 7 },
    'ev3-haldi-khela-05f8f146.png': { off: -1, align: 'center', wkT: VAR[1], wk: [403, 545, 510, 579],
      num: [401, 594, 506, 652], supD: 1, mon: [393, 667, 519, 695], monD: 7 },
    'ev4-mangal-fera-55a57e81.png': { off: 0, align: 'left', wkT: VAR[2], wk: [116, 467, 225, 497],
      num: [115, 514, 217, 568], supD: 1, mon: [115, 582, 249, 610], monD: 7 }
  };

  function paint(file, img, G, B, hashtag) {
    var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    if (c.width !== 941 || c.height !== 1672) return null;      // another picture: leave it
    var x = c.getContext('2d', { willReadFrequently: true }), col;
    x.drawImage(img, 0, 0);
    if (file === PICS[0]) {
      var names = [299, 1166, 649, 1194], dl = [353, 1276, 587, 1304], city = [440, 1319, 503, 1340],
        hash = [359, 1376, 584, 1397];
      col = inkColour(x, names);
      [names, dl, city, hash].forEach(function (b) { cover(x, b); });
      like(x, 'Krutarth & Harsiddhi', G + ' & ' + B, '400 #px ' + SERIF, names, 'center', col, 560);
      // date line: the page's three days, e.g. "12th - 14th July, 2026"
      var a = day(-2), z = day(0), f = '400 #px ' + SERIF, m = box(x, '2026', f, 100), size = 100 * 21 / m.a,
        base = 1298, segs = [[String(a.getUTCDate()), 0], [ord(a.getUTCDate()), 1]];
      if (a.getUTCMonth() !== z.getUTCMonth()) {
        segs.push([' ' + MONTHS[a.getUTCMonth()] + (a.getUTCFullYear() !== z.getUTCFullYear() ? ', ' + a.getUTCFullYear() : ''), 0]);
      }
      segs.push([' \u2013 ' + z.getUTCDate(), 0], [ord(z.getUTCDate()), 1],
        [' ' + MONTHS[z.getUTCMonth()] + ', ' + z.getUTCFullYear(), 0]);
      var tot = 0, ws = segs.map(function (s) {
        x.font = f.replace('#', s[1] ? size * 0.55 : size); var w = x.measureText(s[0]).width; tot += w; return w;
      });
      var px = 470 - tot / 2;
      x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
      segs.forEach(function (s, i) {
        x.font = f.replace('#', s[1] ? size * 0.55 : size); x.fillText(s[0], px, s[1] ? base - size * 0.36 : base); px += ws[i];
      });
      like(x, 'Surat', 'Vadodara', '400 #px ' + SERIF, city, 'center', col, 0, true);
      like(x, '#KruSiddhiKiJodi', hashtag, '400 #px ' + SERIF, hash, 'center', col, 420);
    } else if (file === PICS[1]) {
      var bn = [193, 828, 748, 922], gn = [251, 1109, 693, 1211], h2 = [351, 1456, 586, 1487];
      col = inkColour(x, bn);
      var col2 = inkColour(x, [298, 1269, 640, 1300]);
      [bn, gn, h2].forEach(function (b) { cover(x, b); });
      like(x, 'Harsiddhi Trivedi', B + ' Trivedi', '400 #px ' + SCRIPT, bn, 'center', col, 600);
      like(x, 'Krutarth Joshi', G + ' Joshi', '400 #px ' + SCRIPT, gn, 'center', col, 600);
      like(x, '#KruSiddhiKiJodi', hashtag, '400 #px ' + SERIF, h2, 'center', col2, 420);
    } else {
      dateBlock(x, CARDS[file]);
      if (file === PICS[2]) {
        var ln = [105, 648, 564, 676];
        col = inkColour(x, ln);
        cover(x, ln);
        like(x, 'festivities of Harsiddhi and Krutarth', 'festivities of ' + B + ' and ' + G, 'italic 400 #px ' + SERIF,
          ln, 'left', col, 600);
      }
    }
    return c.toDataURL('image/jpeg', 0.9);
  }
  function icon(g, b) {               // the "JH" monogram: pink and green initials
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256);
    x.font = '600 150px "Cormorant Garamond",Georgia,serif'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    var w1 = x.measureText(g).width, w2 = x.measureText(b).width, left = 128 - (w1 + w2 - 18) / 2;
    x.fillStyle = '#d8566c'; x.fillText(g, left, 185);
    x.fillStyle = '#2f5233'; x.fillText(b, left + w1 - 18, 185);
    return c.toDataURL('image/png');
  }

  function start() {
    W = window.WL;
    if (!W || !W.active) return;
    var G = W.groom || 'Krutarth', B = W.bride || 'Harsiddhi';
    var hashtag = (W.groom || W.bride) ? '#' + tag(G) + tag(B) + 'KiJodi' : '#KruSiddhiKiJodi';
    var gf = document.createElement('link');
    gf.rel = 'stylesheet';
    gf.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@500&family=Tinos:ital@0;1&display=swap';
    document.head.appendChild(gf);
    // the pictures stay out of sight until they show the new names and dates
    var hold = document.createElement('style');
    hold.textContent = PICS.map(function (p) { return 'img[src$="' + p + '"]'; }).join(',') + '{visibility:hidden!important}';
    document.head.appendChild(hold);
    var made = {};
    fonts().then(function () {
      return Promise.all(PICS.map(function (p) {
        return load(A + p).then(function (i) { made[p] = paint(p, i, G, B, hashtag); }).catch(function () {});
      }));
    }).then(function () {
      var st = document.createElement('style'), css = '';
      st.setAttribute('data-wedding-link', '');
      PICS.forEach(function (p) {
        if (made[p]) {
          css += 'img[src$="' + p + '"]{object-position:-99999px 0!important;background:url("' + made[p] +
            '") center/100% 100% no-repeat!important}';
        }
      });
      st.textContent = css;
      document.head.appendChild(st);
      if (W.groom || W.bride) {
        var ic = icon(first(G), first(B));
        document.querySelectorAll('link[rel~="icon"]').forEach(function (l) { l.setAttribute('href', ic); });
      }
      window.WL_PICS = made;
    }).catch(function () { /* the template pictures stay */ }).then(function () {
      if (hold.parentNode) hold.parentNode.removeChild(hold);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else setTimeout(start, 0);
})();
