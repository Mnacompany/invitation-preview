/* Folding Gold Card (JoyInvite "Vow Katha" theme demo, Virat & Anushka, 11 events over 08-14 July 2028, Kasturi Bagh,
   Jaipur; one 4 MB page, everything embedded) - what wedding-link.js changes. Copied into the site as
   wedding-link.config.js.
   The text is written in the HTML, so the rules below change it: the names on the opened card, the families, the
   footer, the tab title; the date under the diya (day, month, year, weekday), the lines a guest hears after lighting it
   ("Diya lit. Wedding date: ...", the announcement), "08 to 14 July 2028" (two places, two months when needed), and the
   six day headings of the festivities (day, month + year, weekday; each day keeps its distance from the Wedding day).
   Changes in tools\sites\folding-gold-card.json: the countdown counts to the link's date (8 PM IST); RSVP on WhatsApp
   and the call link go to 9714257330 (the owner's demo number); the WhatsApp message names the link's couple (below).
   Not changed: the parents' and family names (Rathee, Dalal), Kasturi Bagh, the times, the shloka; the data list in the
   page's script that the page never shows. No picture has names or dates painted in (the wax seal is plain). */
(function () {
  var DAYS = [['08', 'Saturday', -4], ['09', 'Sunday', -3], ['10', 'Monday', -2], ['11', 'Tuesday', -1],
    ['12', 'Wednesday', 0], ['14', 'Friday', 2]];
  var rules = [
    ['08 to 14 July 2028', '{-4:DD} to {2:DD} {2:Month} {2:YYYY}', '{-4:DD} {-4:Month} to {2:DD} {2:Month} {2:YYYY}'],
    ['Wednesday, 12 July 2028', '{Day}, {D} {Month} {YYYY}'],
    ['12 July 2028', '{D} {Month} {YYYY}'],
    ['Wednesday \u00b7 8:00 PM onwards', '{Day} \u00b7 8:00 PM onwards'],
    { find: '12', to: '{D}', exact: true, sel: '.date-reveal h2' },
    { find: 'July', to: '{Month}', exact: true, sel: '.date-reveal h2' },
    { find: '2028', to: '{YYYY}', exact: true, sel: '.date-reveal h2' },
    { find: 'July 2028', to: '{Month} {YYYY}', sel: 'footer' }
  ];
  DAYS.forEach(function (d, i) {
    var o = d[2] + ':', sel = '.festivity-day:nth-child(' + (i + 1) + ') .day-heading';
    if (d[0] !== '12') rules.push([d[0] + ' July 2028', '{' + o + 'DD} {' + o + 'Month} {' + o + 'YYYY}']);   // section labels
    rules.push({ find: d[0], to: '{' + o + 'DD}', exact: true, sel: sel });
    rules.push({ find: 'JULY 2028', to: '{' + o + 'MONTH} {' + o + 'YYYY}', exact: true, sel: sel });
    rules.push({ find: d[1], to: '{' + o + 'Day}', exact: true, sel: sel });
  });
  window.WL_CONFIG = {
    wedding: '2028-07-12',          // Baraat + Wedding (weddingIso 2028-07-12 20:00 IST); Reception two days later
    groom: ['Virat'],
    bride: ['Anushka'],
    title: '{groom} & {bride} \u00b7 Wedding Celebration',
    rules: rules
  };
})();

// The RSVP button's WhatsApp message names the link's couple (the address is written in the HTML).
document.addEventListener('DOMContentLoaded', function () {
  var W = window.WL, a = document.getElementById('rsvpLink');
  if (!W || !W.active || !a) return;
  var m = /^([^?]*\?text=)(.*)$/.exec(a.getAttribute('href') || '');
  if (!m) return;
  try { a.setAttribute('href', m[1] + encodeURIComponent(W.t(decodeURIComponent(m[2])))); } catch (e) { /* keep it */ }
});
