/* Lake Palace (Invifest "Vivah" demo, Advait & Naina, 9-12 December 2027, Udaipur) - what wedding-link.js changes.
   Copied into the site as wedding-link.config.js.
   The page is written by its script from one data object; a change in tools\sites\lake-palace.json calls WLV(data)
   right after that object is made: names everywhere (texts and the head), hashtag, scratch-card date and weekday,
   the six cards' days and weekdays (moved with the wedding day), calendar month and ring, countdown, closing line.
   File names, the slug and addresses in the data are left alone (they contain "advait-naina").
   Not changed: parents' names, venues, times, the photos (the couple's photo is the template's).
   Head: neutral title and descriptions, the shop's share picture and address left out (sites json); the tab
   title names the couple when the link does.
   RSVP: the page's "demo" mode sent nothing; WLRSVP (below, called by a change in the sites json) opens WhatsApp to
   919714257330 with the guest's answers (not tested - owner's rule). Contact buttons: 919714257330 (sites json). */
window.WL_CONFIG = {
  wedding: '2027-12-12',          // Baraat & Wedding (countdown 2027-12-12 17:00 IST)
  groom: ['Advait'],
  bride: ['Naina'],
  rules: [
    ['#PadharoMhareAdvaitNaina', '#PadharoMhare{groomTag}{brideTag}'],
    ['12 December 2027', '{D} {Month} {YYYY}'],
    ['December 2027', '{Month} {YYYY}'],
    ['2027 \u00b7 Four days', '{YYYY} \u00b7 Four days'],
    ['Sunday \u00b7 Baraat', '{Day} \u00b7 Baraat'],
    { find: 'December', to: '{Month}', exact: true }
  ],
  title: ['{groom} & {bride} - Wedding Invitation', '{groom} & Naina - Wedding Invitation',
    'Advait & {bride} - Wedding Invitation', 'Wedding Invitation | {D} {Month} {YYYY}']
};

window.WLV = function (D) {
  var W = window.WL;
  if (!W || !W.active || !D || !D.names) return;
  if (W.groom) D.names.a = W.groom;
  if (W.bride) D.names.b = W.bride;
  var FILE = /\.(webp|jpe?g|png|svg|gif|mp3|mp4|webm)(\?|$)|^lib:|^https?:|^\.?\//i;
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
  var w = at(0);
  if (D.date) D.date.day = String(w.getUTCDate());
  if (D.functions) {
    D.functions.month = MONTHS[w.getUTCMonth()].slice(0, 3);
    (D.functions.items || []).forEach(function (f) {
      if (typeof f.date !== 'number') return;
      var x = at(f.date - 12);
      f.date = x.getUTCDate();
      f.dow = DAYS[x.getUTCDay()].slice(0, 3);
    });
  }
  if (D.calendar) { D.calendar.year = w.getUTCFullYear(); D.calendar.month = w.getUTCMonth() + 1; D.calendar.ring = w.getUTCDate(); }
  if (D.countdown && typeof D.countdown.at === 'string') D.countdown.at = W.d(D.countdown.at);
};

// The RSVP card's answers as a WhatsApp message (the template's demo mode sent them nowhere).
window.WLRSVP = function (f, D) {
  try {
    var who = D && D.names ? D.names.a + ' & ' + D.names.b : '';
    var lines = ['RSVP' + (who ? ' - ' + who + ' wedding' : ''), 'Name: ' + (f.name || ''), 'Attending: ' + (f.attendance || '')];
    if (f.guest_count) lines.push('Guests: ' + f.guest_count);
    if (f.events && f.events.length) lines.push('Celebrations: ' + [].concat(f.events).join(', '));
    if (f.phone) lines.push('Phone: ' + f.phone);
    if (f.message) lines.push('Message: ' + f.message);
    window.open('https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  } catch (e) { /* the card still thanks the guest */ }
};
