/* Crimson Temple (template couple Kuberan Nadarajah & Cantiriga Subramaniam, Saturday
   12 December 2026, 6-9 PM, LH Banquet Hall, Klang, Malaysia) - what wedding-link.js changes. Copied into the site as
   wedding-link.config.js.
   Follows the link: the names everywhere (hero - the template's second names "Nadarajah" / "Subramaniam" are left out,
   a two-word name from the link shows its last word in their place -, message and thank-you signatures, families,
   photo descriptions, screen-reader labels), the wedding card's date tile (day, month, weekday), the thank-you line
   "12 · 12 · 2026 · Klang" and the tab title. This design has no countdown and no calendar button.
   Code changes are in tools\sites\crimson-temple.json: the hero names pass through WL_SITE.hero, neutral head texts
   for link previews, the guest guide's "Need help planning?" WhatsApp goes to 919714257330, the maker's footer credit
   is left out, the /admin pages are switched off, and the RSVP no longer writes to the maker's database (its address
   and key are removed): WLRSVP below opens WhatsApp to 919714257330 with the guest's answers (not tested - owner's
   rule).
   Not changed: parents' names, venue, times, the guest guide (Klang routes), the couple's photos (no names or dates are
   painted into any picture). */
(function () {
  window.WL_SITE = {
    // the hero's two name lines: "Kuberan <span>Nadarajah</span>"; a name from the link replaces the whole line
    hero: function (who, jsx, d) {
      var W = window.WL, n = W && W[who];
      if (!n) return d;
      var i = n.lastIndexOf(' ');
      if (i < 1) return [n];
      return [n.slice(0, i + 1), jsx('span', { className: 'hero-v2__surname', children: n.slice(i + 1) })];
    }
  };

  window.WL_CONFIG = {
    wedding: '2026-12-12',          // the wedding ceremony (Saturday, 6:00 PM - 9:00 PM)
    groom: ['Kuberan Nadarajah', 'N. Kuberan', 'Kuberan'],
    bride: ['Cantiriga Subramaniam', 'S. Cantiriga', 'Cantiriga'],
    title: ['{groom} & {bride} | Wedding Invitation', '{groom} & Cantiriga | Wedding Invitation',
      'Kuberan & {bride} | Wedding Invitation'],
    rules: [
      ['12 · 12 · 2026', '{DD} · {MM} · {YYYY}'],
      { find: '12', to: '{DD}', exact: true, sel: '.wedding-scene__date' },
      { find: 'Dec', to: '{Mon}', exact: true, sel: '.wedding-scene__date' },
      { find: 'Saturday', to: '{Day}', exact: true, sel: '.wedding-scene__date' }
    ]
  };

  // The RSVP form's answers as a WhatsApp message (the original wrote them into the maker's database).
  window.WLRSVP = function (r) {
    try {
      var W = window.WL || {};
      var who = (W.groom || 'Kuberan') + ' & ' + (W.bride || 'Cantiriga');
      var lines = ['RSVP - ' + who + ' wedding', 'Name: ' + r.name,
        'Attending: ' + (r.attendance === 'yes' ? 'Yes' : 'No')];
      if (r.attendance === 'yes') lines.push('Guests: ' + r.guests);
      if (r.note) lines.push('Note: ' + r.note);
      var url = 'https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n'));
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else location.href = url;
    } catch (e) { /* the form still thanks the guest */ }
  };
})();
