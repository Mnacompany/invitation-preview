/* Starry Night Palace (JoyInvite "Knot Katha" theme demo, Nikhil & Sanya, 11 functions over 08-14 July 2028, Jaipur) -
   what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   The page paints everything from one CONFIG object in its script (the same studio code as Rajasthan Palace), so a
   change in tools\sites\starry-night-palace.json calls WLJOY(CONFIG) just before the page's render(): the couple's
   names (invitation, parents' block, closing card, footer, tab title), the hashtag over the Ganesha, the date the page
   is built from (countdownIso: invitation date, scratch card, countdown dials and the date under them, footer month =
   the link's date, the Wedding at 8 PM) and every function card's date badge and weekday move with the link.
   The template's big date was the Reception (Friday 14 July); with a date in the link the big date is the Wedding day.
   The WhatsApp RSVP message names the link's couple (also in the page's own "WhatsApp fix" script, changed in the
   sites json). RSVP, WhatsApp and Call go to 9714257330 (the owner's demo number).
   Not changed: the parents' names, Kasturi Bagh / Jaipur, the times; no picture has names or dates painted in. */
window.WL_CONFIG = {
  wedding: '2028-07-12',          // the Wedding (8 PM); the template's "big day" was the Reception two days later
  groom: ['Nikhil'],
  bride: ['Sanya'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['#NikhilWedsSanya', '#{groomTag}Weds{brideTag}']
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
  // the big day (invitation, scratch card, countdown, footer month) = the link's date, the Wedding, at 8 PM IST
  if (W.date) C.countdownIso = W.date + 'T20:00:00+05:30';
  ['hashtag', 'rsvpWhatsappMessage', 'rsvpMessage'].forEach(function (k) {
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
