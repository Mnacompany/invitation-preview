/* Madhuban (Invifest demo, Kartik & Revati, 3-4 December 2027, Kesar Kunj Palace, Jaipur) - what wedding-link.js
   changes. Copied into the site as wedding-link.config.js.
   The page is written by its script from one data object; a change in tools\sites\madhuban.json calls WLV(data)
   right after that object is made: names everywhere (gate, hero, invitation, photo text, head), the hero's two days
   and month, the countdown, and both celebration days (weekday, date, month) move with the wedding day.
   File names, the slug and addresses in the data are left alone.
   The crest picture has "KR" painted in: with names in the link, a patch of the crest's own sky with the couple's
   initials in the page's gold serif is laid over those letters (css below).
   Not changed: parents' and family names (Saraf, Bhatia), venue, times. Enquiry phone numbers: 9714257330 (sites json). */
window.WL_CONFIG = {
  wedding: '2027-12-04',          // the wedding day (Haldi, Wedding, Phere); Mayra and Sangeet the day before
  groom: ['Kartik'],
  bride: ['Revati'],
  rules: [
    ['DECEMBER, 2027', '{MONTH}, {YYYY}', '{-1:MONTH} / {MONTH}, {YYYY}']
  ],
  css: [
    'div:has(> img[src*="crest-kr-v1"]){position:relative;container-type:inline-size}' +
    'div:has(> img[src*="crest-kr-v1"])::before{content:"";position:absolute;left:26%;width:48%;top:0;margin-top:7%;' +
    'aspect-ratio:48/38;background:radial-gradient(closest-side,#f3f6f9 0%,#f1f5f8 72%,rgba(241,245,248,0) 100%);pointer-events:none}' +
    'div:has(> img[src*="crest-kr-v1"])::after{content:"{g}{b}";position:absolute;left:26%;width:48%;top:0;margin-top:7%;' +
    'aspect-ratio:48/38;display:flex;align-items:center;justify-content:center;font-family:var(--font-serif),Georgia,serif;' +
    'font-size:15cqw;letter-spacing:.02em;line-height:1;background:linear-gradient(90deg,#a46d3e 0%,#d79a4c 50%,#a46d3e 100%);' +
    '-webkit-background-clip:text;background-clip:text;color:transparent;pointer-events:none}'
  ]
};

window.WLV = function (D) {
  var W = window.WL;
  if (!W || !W.active || !D || !D.names) return;
  if (W.groom) D.names.a = W.groom;
  if (W.bride) D.names.b = W.bride;
  var FILE = /\.(webp|jpe?g|png|svg|gif|mp3|mp4|webm|woff2?|otf|ttf)(\?|$)|^lib:|^https?:|^\.?\//i;
  (function walk(o) {
    for (var k in o) {
      if (!Object.prototype.hasOwnProperty.call(o, k) || k === 'slug' || k === 'family') continue;
      var v = o[k];
      if (typeof v === 'string') { if (!FILE.test(v)) o[k] = W.t(v); } else if (v && typeof v === 'object') walk(v);
    }
  })(D);
  if (!W.shift) return;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var day0 = Date.parse(W.date + 'T00:00:00Z');
  function at(off) { return new Date(day0 + off * 864e5); }
  function sfx(d) { return (d % 100 >= 11 && d % 100 <= 13) ? 'th' : (['th', 'st', 'nd', 'rd'][d % 10] || 'th'); }
  if (D.hero && Array.isArray(D.hero.days)) {
    D.hero.days = D.hero.days.map(function (p) {
      var x = at(+p[0] - 4), d = x.getUTCDate();
      return [String(d), sfx(d).toUpperCase()];
    });
  }
  if (D.countdown && typeof D.countdown.at === 'string') D.countdown.at = W.d(D.countdown.at);
  if (D.celebrations && Array.isArray(D.celebrations.days)) {
    D.celebrations.days.forEach(function (c) {
      var x = at(+c.n - 4), d = x.getUTCDate();
      c.weekday = DAYS[x.getUTCDay()];
      c.n = String(d);
      c.sup = sfx(d);
      c.monthYear = MONTHS[x.getUTCMonth()] + ', ' + x.getUTCFullYear();
    });
  }
};
