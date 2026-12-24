/* Maroon Temple (template couple Isakkiraja & Aanandi, Sivakasi, 12-13 September 2026,
   reception in Erode on the 17th) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Follows the link: the names everywhere (hero "Isakkiraja Weds Aanandi", the message and thank-you signatures, the
   families' name lines - the full names "Isakkiraja I" / "Aanandi A" become the link's names -, screen-reader labels,
   the iPhone home-screen icon - drawn again with the new initials -), every date (the doors' "13 · 09 · 2026", the
   countdown, the three day tiles with day, month and weekday: groom welcoming and engagement the day before, the
   reception four days after) and the tab title.
   Code changes are in tools\sites\maroon-temple.json: the bundle's two groups (dates) pass through WL_SITE below, the
   countdown asks WL.d, the families' name lines take the link's names (a one-word name shows whole), neutral head
   texts for link previews, the guest guide's "Need help planning?" WhatsApp goes to 919714257330, and the maker's
   footer credit ("Made with ... by ...", "Create your own invitation") is left out.
   Not changed: parents' names, home towns, venues, cities, times, the guest guide, the couple pictures and the share
   picture thumbnail.jpg (a painted "I ♥ A" monogram; only link previews use it). No form on this design. */
(function () {
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function initial(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }

  window.WL_SITE = {
    // ve = the two groups (wedding in Sivakasi, reception in Erode): each day moves with the link's date
    groups: function (list) {
      var W = window.WL;
      if (!W || !W.shift) return list;
      list.forEach(function (g) {
        (g.days || []).forEach(function (d) {
          d.dateTime = W.d(d.dateTime);
          var x = new Date(d.dateTime + 'T00:00:00Z');
          d.date = pad(x.getUTCDate()); d.month = MON[x.getUTCMonth()]; d.day = DAYS[x.getUTCDay()];
        });
      });
      return list;
    }
  };

  window.WL_CONFIG = {
    wedding: '2026-09-13',          // the wedding ceremony (Sunday, 7:15 AM IST)
    groom: ['Isakkiraja I', 'Isakkiraja'],
    bride: ['Aanandi A', 'Aanandi'],
    title: ['{groom} & {bride} | Wedding Invitation', '{groom} & Aanandi | Wedding Invitation',
      'Isakkiraja & {bride} | Wedding Invitation'],
    dateAttrs: [],                  // the days' dateTime comes from the data WL_SITE.groups already moves
    rules: [
      ['13 September 2026', '{D} {Month} {YYYY}'],
      { find: '13', to: '{DD}', exact: true, sel: '.ceremonial-opening__date' },
      { find: '09', to: '{MM}', exact: true, sel: '.ceremonial-opening__date' },
      { find: '2026', to: '{YYYY}', exact: true, sel: '.ceremonial-opening__date' }
    ]
  };

  // the iPhone home-screen icon was the share picture with "I ♥ A": with names, a cream tile with the new initials
  function icon() {
    var W = window.WL;
    if (!W) return setTimeout(icon, 20);
    if (!(W.groom || W.bride)) return;
    var l = document.querySelector('link[rel="apple-touch-icon"]');
    if (!l) return;
    var c = document.createElement('canvas'), x;
    c.width = c.height = 360;
    x = c.getContext('2d');
    x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, 360, 360);
    x.strokeStyle = '#c9a45c'; x.lineWidth = 4; x.strokeRect(16, 16, 328, 328);
    var gold = x.createLinearGradient(0, 90, 0, 270);
    gold.addColorStop(0, '#e6c983'); gold.addColorStop(0.5, '#c39a4c'); gold.addColorStop(1, '#9c7432');
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '500 150px "Bodoni Moda", Georgia, "Times New Roman", serif';
    x.fillText(initial(W.groom || 'Isakkiraja'), 112, 238, 130);
    x.fillText(initial(W.bride || 'Aanandi'), 250, 238, 130);
    x.font = '40px Georgia, serif'; x.fillText('\u2665', 181, 200);
    try { l.setAttribute('href', c.toDataURL('image/png')); } catch (e) { /* keep the old icon */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', icon); else icon();
})();
