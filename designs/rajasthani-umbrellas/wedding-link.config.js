/* Rajasthani Umbrellas (Inviteque "Rajasthani Vows" preview, Abhishek & Kanika, Friday 18 December 2026, The Leela
   Palace, New Delhi) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   The template keeps its demo couple in its own data object (rajasthani-vows chunk); a change in
   tools\sites\rajasthani-umbrellas.json calls WLIQ(data) right after that object is made, before the app reads it:
   names (hero, footer names), hero month / day / year and the weekday (typed text in the template, worked out here),
   the four events' dates ("18 DEC, 2026", all on the wedding day), the moments' date line, the countdown target
   (09:00 on the wedding day, no time zone, as the template). All visible text is made by the script, so React never
   sees a mismatch. Names are drawn in the Modernline font: Latin letters only.
   Not changed: venue and address, the time line 09:00 AM - 10:30 AM, event times, welcome text, photos (stock-style
   couple, no names painted in any picture or film frame on the page).
   RSVP: the card's preview mode sent nothing; WLRSVP (below, called by a change in the sites json) opens WhatsApp to
   919714257330 with the guest's answers, the "Preview Demo" line is hidden (not tested - owner's rule). The shop's
   API address, its WhatsApp number, head tags, JSON-LD and logo icons are replaced in the sites json; the data's
   unused "INVITEQUE" brand word is emptied. */
window.WL_CONFIG = {
  wedding: '2026-12-18',          // the wedding day (Friday); all four events are on it
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: ['{groom} & {bride} \u00b7 Wedding Invitation'],
  rules: []
};

/* ---- the same code in all five Inviteque link versions (rose-palace, pink-lotus, maroon-florals,
   rajasthani-umbrellas, temple-gopuram); only SHAPE differs ---- */
(function () {
  var SHAPE = 'rajasthani';       // the data object that holds this design's couple: data | rajasthani | southern
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var FILE = /\.(webp|jpe?g|png|svg|gif|mp3|mp4|webm|woff2?|otf|ttf)(\?|$)|^data:|^https?:|^\.?\//i;
  function monthIndex(s) {
    var t = String(s || '').slice(0, 3).toLowerCase();
    for (var i = 0; i < 12; i++) if (MONTHS[i].slice(0, 3).toLowerCase() === t) return i;
    return -1;
  }
  // a month or weekday name written like the template's: three letters or whole, CAPITALS or not
  function like(old, word) {
    var s = String(old || ''), v = s.length > 3 ? word : word.slice(0, 3);
    return s && s === s.toUpperCase() ? v.toUpperCase() : v;
  }
  function moved(y, mi, d) { return new Date(Date.UTC(y, mi, d) + window.WL.shift * 864e5); }
  function day(old, d) { return /^0\d$/.test(String(old)) && d < 10 ? '0' + d : String(d); }
  // "18 DEC, 2026" / "25 NOVEMBER 2026" / "28 November 2026" -> the same day moved with the link's date
  function moveText(s) {
    var m = /^(\s*)(\d{1,2})(\s+)([A-Za-z]+)(,?\s+)(\d{4})(\s*)$/.exec(typeof s === 'string' ? s : ''), mi, x;
    if (!m || (mi = monthIndex(m[4])) < 0) return s;
    x = moved(+m[6], mi, +m[2]);
    return m[1] + day(m[2], x.getUTCDate()) + m[3] + like(m[4], MONTHS[x.getUTCMonth()]) + m[5] + x.getUTCFullYear() + m[7];
  }
  // day / month / year (and weekday) kept in separate fields of one object
  function moveFields(o, dk, mk, yk, wk) {
    if (!o) return;
    var mi = monthIndex(o[mk]);
    if (mi < 0 || !+o[dk] || !+o[yk]) return;
    var x = moved(+o[yk], mi, +o[dk]);
    o[dk] = day(o[dk], x.getUTCDate());
    o[mk] = like(o[mk], MONTHS[x.getUTCMonth()]);
    o[yk] = String(x.getUTCFullYear());
    if (wk && typeof o[wk] === 'string' && o[wk]) o[wk] = like(o[wk], DAYS[x.getUTCDay()]);
  }
  function names(o) {
    var W = window.WL;
    if (!o) return;
    if (W.groom && 'groomName' in o) o.groomName = W.groom;
    if (W.bride && 'brideName' in o) o.brideName = W.bride;
  }
  function texts(o) {                 // every other text of the data through the name rules
    var W = window.WL;
    (function walk(x) {
      for (var k in x) {
        if (!Object.prototype.hasOwnProperty.call(x, k) || k === 'id') continue;
        var v = x[k];
        if (typeof v === 'string') { if (!FILE.test(v)) x[k] = W.t(v); } else if (v && typeof v === 'object') walk(v);
      }
    })(o);
  }
  function remember(g, b) { window.WLIQ_NAMES = { g: g || '', b: b || '' }; }

  window.WLIQ = function (o) {
    var W = window.WL, shape;
    try {
      if (!o || typeof o !== 'object') return;
      shape = o.content && 'groomName' in o.content ? 'data' : o.fields && o.demo ? 'southern' :
        o.hero && o.schedule && o.countdown ? 'rajasthani' : '';
      if (!shape) return;
      if (W && W.active) {
        texts(o);
        if (shape === 'data') {
          names(o.content);
          if (W.shift) moveFields(o.content, 'weddingDate', 'weddingMonth', 'weddingYear');
        } else if (shape === 'rajasthani') {
          names(o.hero);
          if (W.shift) {
            moveFields(o.hero, 'weddingDate', 'weddingMonth', 'weddingYear', 'dayOfWeek');
            (o.schedule.items || []).forEach(function (e) { if (e && e.date) e.date = moveText(e.date); });
            if (typeof o.countdown.targetDate === 'string') o.countdown.targetDate = W.d(o.countdown.targetDate);
          }
        } else {
          names(o.fields);
          names(o.demo.hero);
          if (W.shift) {
            moveFields(o.fields, 'weddingDate', 'weddingMonth', 'weddingYear', 'dayOfWeek');
            if (typeof o.fields.weddingDateISO === 'string') o.fields.weddingDateISO = W.d(o.fields.weddingDateISO);
            (o.fields.events || []).forEach(function (e) { if (e && e.date) e.date = moveText(e.date); });
            var h = o.demo.hero;
            if (h) {
              var before = h.dateLine;
              h.dateLine = moveText(h.dateLine);
              var m = /^\s*(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})/.exec(before || ''), mi = m ? monthIndex(m[2]) : -1;
              if (mi >= 0 && h.dayOfWeek) h.dayOfWeek = like(h.dayOfWeek, DAYS[moved(+m[3], mi, +m[1]).getUTCDay()]);
            }
            if (o.demo.countdown && typeof o.demo.countdown.targetDateTimeISO === 'string') {
              o.demo.countdown.targetDateTimeISO = W.d(o.demo.countdown.targetDateTimeISO);
            }
          }
        }
      }
      if (shape === SHAPE) {
        var c = shape === 'data' ? o.content : shape === 'rajasthani' ? o.hero : o.demo.hero;
        remember(c.groomName, c.brideName);
      }
    } catch (e) { /* the page keeps the template's data */ }
  };

  // The RSVP card's answers as a WhatsApp message to the owner's demo number (the shop's preview sent them nowhere).
  window.WLRSVP = function (f) {
    try {
      var n = window.WLIQ_NAMES || {}, who = [n.g, n.b].filter(Boolean).join(' & ');
      var lines = ['RSVP' + (who ? ' - ' + who + ' wedding' : ''), 'Name: ' + (f.name || ''),
        'Attending: ' + (f.attendance === 'no' ? 'No, regretfully' : 'Yes')];
      if (f.attendance !== 'no') {
        lines.push('Guests: ' + f.guests);
        if (f.events && f.events.length) lines.push('Events: ' + f.events.join(', '));
      }
      if (f.message) lines.push('Message: ' + f.message);
      window.open('https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    } catch (e) { /* the card still thanks the guest */ }
  };
})();
