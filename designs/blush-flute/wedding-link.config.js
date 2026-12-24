/* Blush Flute (Invifest "Bansuri" demo, Myra & Arjun, 11-12 November 2026, Savoir, New Chandigarh) - what
   wedding-link.js changes. Copied into the site as wedding-link.config.js.
   A Next.js page that arrives pre-rendered: every text is changed only after React took it over (hydrate), so the
   page and its page data stay equal (no React error #418). Names everywhere (hero, invitation, thank-you, hashtag,
   the RSVP thank-you, Instagram handles, picture descriptions, "Dancing till AM, for AM"), the dates (hero month,
   days and year, the countdown line, the four event cards and the wardrobe cards: three on the day before, the
   wedding on the day, the closing line) and both countdowns (changes in tools\sites\blush-flute.json).
   Pictures with the template's initials, drawn again on a canvas when names are in the link: the hero logo
   ("अM" + "ARJUN ♥ MYRA") and the RSVP card's mark - the flute, peacock feather, tassel and lotus taken from the
   painted logo, the groom's initial in Devanagari gold and the bride's initial in red, as in the design; the tab
   icons; the After Party neon "#AMForever"; the opening picture (its "अM" and the heart seal's "A|M" covered and
   redrawn). The opening film shows the same letters while it zooms in on the seal, so with names in the link the
   tap opens the page straight away (a change in the sites json) instead of playing the film.
   Not changed: grandparents, parents and surnames (Kapoor, Malhotra), venue, times, photos, the weather tip.
   RSVP: the template's card threw the answers away; WLRSVP (below, called by a change in the sites json) opens
   WhatsApp to 919714257330 with them (not tested - owner's rule). Contact number: 9714257330 (the second number is
   hidden), head texts neutral, the shop's addresses and share pictures left out (sites json). */
(function () {
  window.WL_CONFIG = {
    wedding: '2026-11-12',          // The Wedding (Baraat 8 PM); Shagun, Haldi and After Party the day before
    hydrate: true,
    groom: ['Arjun'],
    bride: ['Myra'],
    rules: [
      ['#AMForever', '#{g}{b}Forever'],
      ['Dancing till AM, for AM', 'Dancing till AM, for {g}{b}'],
      ['November evenings in New Chandigarh', 'Evenings in New Chandigarh'],   // the weather tip, whatever the month
      ['✦ 12 November 2026 ✦', '✦ {D} {Month} {YYYY} ✦'],
      ['Wed, 11 Nov 2026', '{-1:Dy}, {-1:D} {-1:Mon} {-1:YYYY}'],
      ['Thu, 12 Nov 2026', '{Dy}, {D} {Mon} {YYYY}'],
      ['Wed, 11 Nov', '{-1:Dy}, {-1:D} {-1:Mon}'],
      ['Thu, 12 Nov', '{Dy}, {D} {Mon}'],
      ['11 & 12 November 2026', '{-1:D} & {D} {Month} {YYYY}', '{-1:D} {-1:Month} & {D} {Month} {YYYY}'],
      { find: '11 & 12', to: '{-1:D} & {D}', cross: '{-1:D} {-1:Mon} & {D}', exact: true },
      { find: 'November', to: '{Month}', exact: true },
      { find: '2026', to: '{YYYY}', exact: true },
      { find: 'M', to: '{b}', exact: true },          // the (hidden) header monogram "M & A"
      { find: 'A', to: '{g}', exact: true }
    ],
    title: ['{bride} & {groom} | {D} {Month} {YYYY}', '{bride} & {groom} | Wedding Invitation',
      '{bride} & Arjun | Wedding Invitation', 'Myra & {groom} | Wedding Invitation', 'Wedding Invitation | {D} {Month} {YYYY}']
  };

  function names() { var W = window.WL; return !!(W && W.active && (W.groom || W.bride)); }

  // the opening film shows the template's initials: with names in the link the tap opens the page at once
  window.WLINTRO = function () { return names(); };

  // The RSVP card's answers as a WhatsApp message (the template's card sent them nowhere).
  window.WLRSVP = function (form, attend) {
    try {
      var W = window.WL || {}, who = (W.bride || 'Myra') + ' & ' + (W.groom || 'Arjun');
      var name = form && form.querySelector('input:not([type=hidden]):not([type=radio]):not([type=checkbox])');
      var note = form && form.querySelector('textarea');
      var more = form && form.querySelector('[aria-label="One guest more"]');
      var count = more && more.previousElementSibling ? more.previousElementSibling.textContent.trim() : '';
      var lines = ['RSVP - ' + who + ' wedding', 'Name: ' + (name ? name.value.trim() : ''),
        'Attending: ' + (attend === 'accept' ? 'Yes, joyfully' : attend === 'regret' ? 'No, regretfully' : attend || '')];
      if (attend === 'accept' && count) lines.push('Guests: ' + count);
      if (note && note.value.trim()) lines.push('Advice for the couple: ' + note.value.trim());
      window.open('https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    } catch (e) { /* the card still thanks the guest */ }
  };

  // ---------- pictures with the new initials ----------
  var IMG = './assets/cloned/images/';
  function first(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }
  // the groom's initial in Devanagari, as the design writes "अ" for Arjun
  var DEVA = [['shr', 'श्र'], ['chh', 'छ'], ['aa', 'आ'], ['ai', 'ऐ'], ['au', 'औ'], ['ee', 'ई'], ['ii', 'ई'], ['oo', 'ऊ'],
    ['uu', 'ऊ'], ['kh', 'ख'], ['gh', 'घ'], ['gy', 'ज्ञ'], ['ch', 'च'], ['jh', 'झ'], ['th', 'थ'], ['dh', 'ध'], ['ph', 'फ'],
    ['bh', 'भ'], ['sh', 'श'], ['a', 'अ'], ['e', 'ए'], ['i', 'इ'], ['o', 'ओ'], ['u', 'उ'], ['k', 'क'], ['g', 'ग'], ['c', 'क'],
    ['j', 'ज'], ['t', 'त'], ['d', 'द'], ['n', 'न'], ['p', 'प'], ['f', 'फ़'], ['b', 'ब'], ['m', 'म'], ['y', 'य'], ['r', 'र'],
    ['l', 'ल'], ['v', 'व'], ['w', 'व'], ['s', 'स'], ['h', 'ह'], ['q', 'क़'], ['x', 'क्ष'], ['z', 'ज़']];
  function deva(name) {
    var s = String(name).trim().toLowerCase();
    if (/^[\u0900-\u097f]/.test(s)) return Array.from(s)[0];
    for (var i = 0; i < DEVA.length; i++) if (s.indexOf(DEVA[i][0]) === 0) return DEVA[i][1];
    return first(name);
  }
  function load(src) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
  }
  function fonts() {
    var f = document.fonts;
    if (!f || !f.load) return Promise.resolve();
    var all = Promise.all([f.load('400 200px "Rozha One"', '\u0905'), f.load('600 200px "Playfair Display"'),
      f.load('500 30px Cinzel'), f.load('400 80px "Great Vibes"')]);
    return Promise.race([all, new Promise(function (ok) { setTimeout(ok, 3000); })]).catch(function () {});
  }
  function median(a) { if (!a.length) return null; a.sort(function (p, q) { return p - q; }); return a[a.length >> 1]; }
  // Paints over a part of a picture with the colours just around it (median per direction carried inwards, blended
  // to the average in the middle, soft edge). p = shape (2 = oval, 4 = rounded box). Returns the average colour.
  function patch(x, cx, cy, rx, ry, p, feather) {
    var R = 1 + feather + 0.12, N = 32, i, k;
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
      if (q.r < 1 + feather || q.r > R) continue;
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
  // font size at which a text's drawn shape fits a box
  function fit(x, txt, font, w, h) {
    x.font = font.replace('#', 100);
    var m = x.measureText(txt), tw = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) || m.width,
      th = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) || 70;
    return Math.floor(100 * Math.min(w / tw, h / th));
  }
  // draws text so that its drawn shape is centred on (cx, cy)
  function centred(x, txt, cx, cy, paint) {
    var m = x.measureText(txt);
    var l = m.actualBoundingBoxLeft || 0, r = m.actualBoundingBoxRight || m.width,
      a = m.actualBoundingBoxAscent || 0, dsc = m.actualBoundingBoxDescent || 0;
    paint(cx - (r - l) / 2, cy + (a - dsc) / 2);
  }

  // The mark of the design in the painted logo's own coordinates (751 x 736): flute, feather, tassel and lotus from
  // the logo picture, the new initials between them.
  function drawMark(x, logo, g, b) {
    // flute and peacock feather (above the letters), the tassel on its chain (left of them)
    x.drawImage(logo, 0, 0, 470, 178, 0, 0, 470, 178);
    x.drawImage(logo, 30, 178, 55, 182, 30, 178, 55, 182);
    var dv = deva(g), lb = first(b);
    // groom: gold Devanagari
    var fg = '400 #px "Rozha One","Tiro Devanagari Hindi",serif';
    x.font = fg.replace('#', fit(x, dv, fg, 300, 400));
    var gold = x.createLinearGradient(0, 190, 0, 610);
    gold.addColorStop(0, '#f7df93'); gold.addColorStop(0.35, '#d9a441'); gold.addColorStop(0.7, '#b9832b'); gold.addColorStop(1, '#f0cd78');
    x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    centred(x, dv, 205, 400, function (px, py) {
      x.save(); x.shadowColor = 'rgba(90,55,10,.45)'; x.shadowBlur = 6; x.shadowOffsetY = 3;
      x.fillStyle = '#8f611c'; x.fillText(dv, px + 2, py + 3); x.restore();
      x.fillStyle = gold; x.fillText(dv, px, py);
      x.lineWidth = 2.2; x.strokeStyle = 'rgba(120,80,20,.8)'; x.strokeText(dv, px, py);
      x.lineWidth = 1; x.strokeStyle = 'rgba(255,240,190,.7)'; x.strokeText(dv, px - 1, py - 1);
    });
    // bride: deep red with a gold edge
    var fb = '600 #px "Playfair Display",Georgia,serif';
    x.font = fb.replace('#', fit(x, lb, fb, 400, 420));
    var red = x.createLinearGradient(0, 190, 0, 610);
    red.addColorStop(0, '#b8162f'); red.addColorStop(0.6, '#93101f'); red.addColorStop(1, '#6f0a18');
    centred(x, lb, 470, 398, function (px, py) {
      x.save(); x.shadowColor = 'rgba(70,10,10,.4)'; x.shadowBlur = 6; x.shadowOffsetY = 3;
      x.lineWidth = 7; x.strokeStyle = '#c99436'; x.strokeText(lb, px, py); x.restore();
      x.fillStyle = red; x.fillText(lb, px, py);
      x.lineWidth = 1.2; x.strokeStyle = 'rgba(247,214,140,.9)'; x.strokeText(lb, px, py);
    });
    // the lotus in front of the letters: only its pink and green, not the painted letter behind it
    var c = document.createElement('canvas'); c.width = 200; c.height = 240;
    var y = c.getContext('2d', { willReadFrequently: true });
    y.drawImage(logo, 545, 390, 200, 240, 0, 0, 200, 240);
    var im = y.getImageData(0, 0, 200, 240), d = im.data;
    for (var i = 0; i < d.length; i += 4) {
      var R = d[i], G = d[i + 1], B = d[i + 2];
      var pink = R > 170 && B > 85 && G > 55 && R - G > 50, green = G > R + 5 && G > B;
      if (!(pink || green)) d[i + 3] = 0;
    }
    y.putImageData(im, 0, 0);
    x.drawImage(c, 545, 390);
  }
  function namesLine(x, G, B, cx, cy, maxW) {
    x.save();
    x.textAlign = 'left'; x.textBaseline = 'middle';
    var size = 30;
    x.font = '500 ' + size + 'px Cinzel, Georgia, serif';
    try { x.letterSpacing = '7px'; } catch (e) { /* older browser */ }
    var a = G.toUpperCase(), h = ' \u2665 ', bb = B.toUpperCase();
    var wa = x.measureText(a).width, wh = x.measureText(h).width, wb = x.measureText(bb).width, tot = wa + wh + wb;
    if (tot > maxW) {
      size = Math.floor(size * maxW / tot); x.font = '500 ' + size + 'px Cinzel, Georgia, serif';
      wa = x.measureText(a).width; wh = x.measureText(h).width; wb = x.measureText(bb).width; tot = wa + wh + wb;
    }
    var left = cx - tot / 2;
    x.fillStyle = '#7b4a1f'; x.fillText(a, left, cy);
    x.fillStyle = '#9a4a24'; x.fillText(h, left + wa, cy);
    x.fillStyle = '#7b4a1f'; x.fillText(bb, left + wa + wh, cy);
    x.restore();
  }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  function makeLogo(logo, g, b) {
    var c = canvas(751, 736), x = c.getContext('2d', { willReadFrequently: true });
    drawMark(x, logo, g, b);
    namesLine(x, g, b, 375, 703, 700);
    return c;
  }
  function makeMark(logo, g, b) {                 // the mark alone, 751 x 640
    var c = canvas(751, 640), x = c.getContext('2d', { willReadFrequently: true });
    drawMark(x, logo, g, b);
    return c;
  }
  function into(w, h, mark, scale, cx, cy, bg) {
    var c = canvas(w, h), x = c.getContext('2d');
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
    x.drawImage(mark, cx - mark.width * scale / 2, cy - mark.height * scale / 2, mark.width * scale, mark.height * scale);
    return c;
  }
  function makePoster(poster, mark, g, b) {
    var c = canvas(poster.naturalWidth, poster.naturalHeight), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(poster, 0, 0);
    var S = c.width / 720;
    x.save(); x.scale(S, S);
    patch(x, 364 * S, 283 * S, 124 * S, 110 * S, 4, 0.12);    // the painted "अM" with flute, feather and lotus
    var k = 236 / 751;
    x.drawImage(mark, 364 - 751 * k / 2, 186, 751 * k, 640 * k);
    var wax = patch(x, 358 * S, 1003 * S, 44 * S, 21 * S, 2, 0.15);   // "A|M" in the heart seal
    x.font = '600 30px Cinzel, Georgia, serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    var t = first(g) + '|' + first(b);
    function rgb(kk, a) {
      return 'rgba(' + Math.round(Math.min(255, wax[0] * kk)) + ',' + Math.round(Math.min(255, wax[1] * kk)) + ',' +
        Math.round(Math.min(255, wax[2] * kk)) + ',' + a + ')';
    }
    x.fillStyle = rgb(0.55, 0.9); x.fillText(t, 359.4, 1004.6);
    x.fillStyle = rgb(1.3, 0.9); x.fillText(t, 357, 1002);
    x.fillStyle = rgb(1.02, 1); x.fillText(t, 358, 1003);
    x.restore();
    return c;
  }
  function makeParty(img, g, b) {
    var c = canvas(img.naturalWidth, img.naturalHeight), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    var S = c.width / 900;
    patch(x, 200 * S, 288 * S, 160 * S, 58 * S, 4, 0.15);   // the neon "#AMForever"
    x.save(); x.scale(S, S);
    var t = '#' + first(g) + first(b) + 'Forever', f = '400 #px "Great Vibes", cursive';
    x.font = f.replace('#', Math.min(84, fit(x, t, f, 290, 80)));
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    centred(x, t, 200, 288, function (px, py) {
      x.shadowColor = '#ff3fd2'; x.shadowBlur = 22; x.lineWidth = 5; x.strokeStyle = 'rgba(255,90,220,.75)'; x.strokeText(t, px, py);
      x.shadowBlur = 10; x.lineWidth = 2.5; x.strokeStyle = '#ff8ae8'; x.strokeText(t, px, py);
      x.shadowBlur = 4; x.fillStyle = '#ffe3f8'; x.fillText(t, px, py);
    });
    x.restore();
    return c;
  }

  function pictures() {
    var W = window.WL;
    if (!names()) return;
    var g = W.groom || 'Arjun', b = W.bride || 'Myra';
    // keep the opening picture out of sight until it carries the new initials
    var hold = document.createElement('style');
    hold.textContent = '.og-intro-film{visibility:hidden!important}';
    document.head.appendChild(hold);
    fonts().then(function () {
      return Promise.all([load(IMG + 'myra-logo.webp'), load(IMG + 'intro-poster-v8.webp'), load(IMG + 'event-after-party-v1.webp')]);
    }).then(function (p) {
      var mark = makeMark(p[0], g, b);
      var logo = makeLogo(p[0], g, b).toDataURL('image/png');
      var mono = into(800, 566, mark, 0.86, 400, 283).toDataURL('image/png');
      var icon = into(512, 512, mark, 0.5, 256, 250, '#efe6db').toDataURL('image/png');
      var poster = makePoster(p[1], mark, g, b).toDataURL('image/jpeg', 0.9);
      var party = makeParty(p[2], g, b).toDataURL('image/jpeg', 0.9);
      window.WL_PICS = { logo: logo, mono: mono, icon: icon, poster: poster, party: party };
      var st = document.createElement('style');
      st.setAttribute('data-wedding-link', '');
      function over(file, url, size) {
        return 'img[src$="' + file + '"]{object-position:-99999px 0!important;background:url("' + url + '") center/' +
          size + ' no-repeat!important}';
      }
      // the opening film's first frame shows the old letters too (the film never plays when names are given)
      st.textContent = over('myra-logo.webp', logo, 'contain') + over('myra-monogram.webp', mono, 'contain') +
        over('event-after-party-v1.webp', party, 'cover') +
        'video.og-intro-film{object-position:-99999px 0!important;background:url("' + poster + '") center/cover no-repeat!important}';
      document.head.appendChild(st);
      document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(function (l) {
        l.setAttribute('href', icon); l.setAttribute('type', 'image/png');
      });
      document.querySelectorAll('video.og-intro-film').forEach(function (v) { v.setAttribute('poster', poster); });
    }).catch(function () { /* the template pictures stay */ }).then(function () {
      if (hold.parentNode) hold.parentNode.removeChild(hold);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(pictures, 0); });
  else setTimeout(pictures, 0);
})();
