/* Anand Karaj Beach (Missing Piece's "Laavan" Framer template for Sikh weddings, Gurjot weds Hineet; Mehendi on
   "Monday, 4th Feb 2026", the other five events on "Friday, March 9th 2026", Goa) - what wedding-link.js changes.
   Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (three screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). Follows the link: the names (opening, invitation, closing), the dates on all six cards (the
   Anand Karaj day and four more events on the link's date, the Mehendi the day before it (the template had it 33 days before); real
   weekdays instead of the template's wrong ones), the hashtag, the tab title and the countdown (counts to the link's
   date; the template counted to the Mehendi - change in tools\sites\anand-karaj-beach.json).
   Changed in the copy (sites json): RSVP pearl button -> WhatsApp 919714257330 (was a placeholder); the sun picture
   opens Google Maps for the template's venue (a new tab), the moon picture instagram.com (was the shop's Instagram);
   the "(c) Missing Piece 2025" line is hidden; neutral tab title "Wedding Invitation" without names; head: neutral
   description, no share picture (it was the shop's advert), no og:url or JSON-LD naming the shop, a gold heart as icon.
   Not changed: Mool Mantar, grandparents' and parents' names, venues, times, "Things to know", the message, photos.
   No picture has names or dates painted in (the phone opening painting has a faint shop mark on its left side). */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Anand Karaj (and four more events)
  hydrate: true,
  groom: ['Gurjot'],
  bride: ['Hineet'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Monday, 4th Feb 2026', '{-1:Day}, {-1:Do} {-1:Mon} {-1:YYYY}'],
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['#BadriKiDulhania', '#{groomTag}Weds{brideTag}']
  ]
};

// Long names: a name line wider than the screen is set a little smaller so it fits (the big script names are sized
// for the template's short names; e.g. "Rahul Kumar" at 52 px is wider than a 360 px phone).
(function () {
  function fit() {
    var W = window.WL;
    if (!W || !W.active || !(W.groom || W.bride)) return;
    var vw = document.documentElement.clientWidth, room = vw - 16;
    var names = [W.groom, W.bride].filter(Boolean).map(function (n) { return n.toUpperCase(); });
    var els = document.querySelectorAll('.framer-text');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], t = (el.textContent || '').trim().toUpperCase();
      if (!t || t.length > 40 || !names.some(function (n) { return t.indexOf(n) >= 0; })) continue;
      if (el.hasAttribute('data-wl-fit')) el.style.fontSize = '';
      var r = document.createRange();
      r.selectNodeContents(el);
      var w = r.getBoundingClientRect().width;
      if (!w || w <= room) continue;
      el.setAttribute('data-wl-fit', '');
      el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * room / w) + 'px';
    }
  }
  var n = 0, id = setInterval(function () { fit(); if (++n > 25) clearInterval(id); }, 1000);
  window.addEventListener('resize', fit);
})();
