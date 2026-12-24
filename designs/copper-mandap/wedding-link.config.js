/* Copper Mandap (JoyInvite "Vivaah Door" theme demo, Virat & Anushka, 11 events over 08-14 July 2028, Kasturi Bagh,
   Jaipur; one 15 MB page with every picture, font and the song embedded) - what wedding-link.js changes.
   Copied into the site as wedding-link.config.js.
   The text is written in the HTML, so the rules below change it: the names (header and footer "V&A" monograms, hero,
   invitation, families, letter signature, gallery label, footer), the hero date "12 · 07 · 2028", the copper scratch
   card (weekday, day, month, year, its label and the "It's a date!" line), the 11 event cards (weekday + date, each
   keeps its distance from the Wedding day), "08 to 14 July 2028" (two months when needed), tab title.
   Changes in tools\sites\copper-mandap.json: the countdown counts to the link's date (8 PM IST), the WhatsApp RSVP text
   names the link's couple, and the "Save the wedding date" calendar file (title, text, date, UID, file name) follows
   the link through WLICS / WLFILE below. RSVP (WhatsApp) and the call link go to 9714257330 (the owner's demo number).
   Not changed: the parents' and family names (Rathee, Dalal), Kasturi Bagh, the times, the Ganesh shloka; no picture
   has names or dates painted in. */
window.WL_CONFIG = {
  wedding: '2028-07-12',          // Baraat + Wedding (WEDDING_DATE 2028-07-12 20:00 IST); Reception two days later
  groom: ['Virat'],
  bride: ['Anushka'],
  title: '{groom} & {bride} \u00b7 Wedding Invitation',
  rules: [
    { find: 'V', to: '{g}', exact: true, sel: '.monogram' },
    { find: 'A', to: '{b}', exact: true, sel: '.monogram' },
    { find: 'V&A', to: '{g}&{b}', exact: true },
    ['12 \u00b7 07 \u00b7 2028', '{DD} \u00b7 {MM} \u00b7 {YYYY}'],
    ['Wednesday \u00b7 Save the date', '{Day} \u00b7 Save the date'],
    { find: '12', to: '{DD}', exact: true, sel: '.revealed-date .date-day' },
    { find: 'JULY', to: '{MONTH}', exact: true, sel: '.revealed-date .date-month' },
    { find: '2028', to: '{YYYY}', exact: true, sel: '.revealed-date .date-year' },
    ['Saturday, 08 July 2028', '{-4:Day}, {-4:DD} {-4:Month} {-4:YYYY}'],
    ['Sunday, 09 July 2028', '{-3:Day}, {-3:DD} {-3:Month} {-3:YYYY}'],
    ['Monday, 10 July 2028', '{-2:Day}, {-2:DD} {-2:Month} {-2:YYYY}'],
    ['Tuesday, 11 July 2028', '{-1:Day}, {-1:DD} {-1:Month} {-1:YYYY}'],
    ['Wednesday, 12 July 2028', '{Day}, {DD} {Month} {YYYY}'],
    ['Friday, 14 July 2028', '{2:Day}, {2:DD} {2:Month} {2:YYYY}'],
    ['12 July 2028', '{D} {Month} {YYYY}'],
    ['08 to 14 July 2028', '{-4:DD} to {2:DD} {2:Month} {2:YYYY}', '{-4:DD} {-4:Month} to {2:DD} {2:Month} {2:YYYY}']
  ]
};

// The "Save the wedding date" calendar file: names, the day (the times stay 20:00-00:00 IST), the UID.
window.WLICS = function (lines) {
  var W = window.WL;
  if (!W || !W.active) return lines;
  return lines.map(function (l) {
    var m = /^(DTSTART|DTEND):(.*)$/.exec(l);
    if (m) return m[1] + ':' + W.d(m[2]);
    if (/^UID:/.test(l)) {
      return 'UID:' + l.slice(4).replace(/(\d{8})(?=@)/, function (d) { return W.d(d); })
        .replace(/^virat/, W.groom ? W.groom.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'virat')
        .replace(/-anushka-/, W.bride ? '-' + W.bride.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' : '-anushka-');
    }
    return W.t(l);
  });
};
// The calendar file's name: Amit-Neha-Wedding.ics (spaces in a name become nothing: RahulKumar-Priya-Wedding.ics).
window.WLFILE = function (s) {
  var W = window.WL;
  if (!W || !W.active) return s;
  function tag(v) { return v.replace(/[^A-Za-z0-9\u00C0-\u024F]+/g, ''); }
  return s.replace(/^Virat/, W.groom ? tag(W.groom) || 'Virat' : 'Virat')
    .replace(/-Anushka-/, W.bride ? '-' + (tag(W.bride) || 'Anushka') + '-' : '-Anushka-');
};
