/* Fairytale Night (Missing Piece's "Whimsical" Christian Framer template, Joshua weds Vanessa, five events 8-11 March
   2026, Villa Bella Rose, Como) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (3 screen-size versions) and React takes it over, so texts change only after React owns
   them (hydrate). The opening writes the names letter by letter from two values in the page module: a change in
   tools\sites\fairytale-night.json gives it WL.groom / WL.bride (React redraws those letters: a few yellow
   "recoverable error" warnings, no red error). Follows the link: names (opening, invitation), the five cards (Welcome
   Party and Opera Night the day before the Ceremony, Cocktail the day after, Reception two days after; the template
   printed "Friday" on all of them), weekdays worked out again, the Instagram handles (@joshua8 / @vannesawilliam), the
   footer's "Mittal family" (another template's family) becomes "Our families", tab title, countdown (counts to the
   link's date, 00:00 UTC; the template's counted to the Cocktail day).
   Changes in the sites json: RSVP WhatsApp -> 919714257330, the map button opens Google Maps for the venue (it pointed
   at missingpiecedesign.com), the Instagram button opens instagram.com (was the shop's), neutral head title and
   description, no shop share picture or tab icon, the "© Missing Piece 2025" line hidden.
   Not changed: parents' names, venues, times, dress code, the slideshow photos, the small shop logos painted into the
   castle, the tree, the fairies, the proposal scene and the cards' balloon. */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Ceremony
  hydrate: true,
  groom: ['Joshua'],
  bride: ['Vanessa'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Friday, March 8th 2026', '{-1:Day}, {-1:Month} {-1:Do} {-1:YYYY}'],
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['Friday, March 10th 2026', '{1:Day}, {1:Month} {1:Do} {1:YYYY}'],
    ['Friday, March 11th 2026', '{2:Day}, {2:Month} {2:Do} {2:YYYY}'],
    ['@joshua8', '@{groomSlug}'],
    ['@vannesawilliam', '@{brideSlug}'],
    ['Mittal family is excited', 'Our families are excited']
  ],
  // the big one-line names of the invitation card (70px) ran just past the edge of 360-px phones with a two-word name
  css: '@media (max-width:389px){[data-framer-name="Aaditya"] .framer-text,[data-framer-name="Veera"] .framer-text{font-size:18vw!important}}'
};
