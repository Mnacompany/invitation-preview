/* Rajasthan Palace (JoyInvite "Vivaah Palace" theme demo, Nikhil & Sanya, 11 functions over 08-14 July 2028, Jaipur) -
   what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   The page paints everything from one CONFIG object in its script, so a change in tools\sites\rajasthan-palace.json
   calls WLJOY(CONFIG) just before the page's render(): the couple's names, the date the whole page is built from
   (countdownIso: big date, scratch card, calendar, countdown, tab title, footer = the link's date, the Wedding) and every function's date and weekday
   move with the link; hashtag, date sticker and "Est." badge follow the rules below.
   Not changed: the parents' names, Kasturi Bagh / Jaipur, the times, the Ganesh shloka; no picture has names painted in.
   The RSVP / call number is 9714257330 (sites json, the owner's demo number). */
window.WL_CONFIG = {
  wedding: '2028-07-12',          // the Wedding (8 PM); the template's "big day" was the Reception two days later
  groom: ['Nikhil'],
  bride: ['Sanya'],
  rules: [
    ['#NikhilWedsSanya', '#{groomTag}Weds{brideTag}'],
    ['08\u201414 Jul 2028', '{-4:DD}\u2014{2:DD} {2:Mon} {2:YYYY}', '{-4:DD} {-4:Mon}\u2014{2:DD} {2:Mon} {2:YYYY}'],
    ['Est. 2028', 'Est. {YYYY}'],
    ['July 2028', '{Month} {YYYY}']
  ]
};

window.WLJOY = function (C) {
  var W = window.WL;
  if (!W || !W.active || !C) return;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  if (W.groom) C.groomName = W.groom;
  if (W.bride) C.brideName = W.bride;
  // the big day (scratch card, countdown, calendar month, tab title) = the link's date, the wedding, at 8 PM IST
  if (W.date) C.countdownIso = W.date + 'T20:00:00+05:30';
  ['hashtag', 'stickerDates', 'stickerBadge', 'rsvpWhatsappMessage', 'shareText'].forEach(function (k) {
    if (typeof C[k] === 'string') C[k] = W.t(C[k]);
  });
  if (!W.shift) return;
  (C.functions || []).forEach(function (f) {
    var m = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(f.date || ''), mi = m ? MONTHS.indexOf(m[2]) : -1;
    if (mi < 0) return;
    var x = new Date(Date.UTC(+m[3], mi, +m[1]) + W.shift * 864e5), d = x.getUTCDate();
    f.date = (d < 10 ? '0' : '') + d + ' ' + MONTHS[x.getUTCMonth()] + ' ' + x.getUTCFullYear();
    f.day = DAYS[x.getUTCDay()];
  });
};
