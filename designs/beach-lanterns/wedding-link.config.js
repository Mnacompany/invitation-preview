/* Beach Lanterns (Missing Piece's "Thalassa" Christian Framer template, Joshua weds Vanessa, five events, Villa Bella
   Rose, Como) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (3 screen-size versions) and React takes it over, so texts change only after React owns
   them (hydrate). Follows the link: names (opening, invitation, footer), the four cards of the main day (Opera Night,
   Ceremony, Cocktail, Reception - the template printed "Friday, March 9th 2026" on all four), the Welcome Party card
   (the template put it 33 days earlier, "Monday, 4th Feb 2026"; here it is the day before), weekdays worked out again, the
   Instagram handles in Things to know (@joshua8 / @vannesawilliam -> the names), tab title, countdown (counts to the
   link's date, 00:00 UTC; the template's counted to the Welcome Party; change in the sites json).
   Changes in tools\sites\beach-lanterns.json: RSVP WhatsApp -> 919714257330, the Instagram button opens instagram.com
   (was the shop's), neutral head title/description, no shop share picture or tab icon, the shop's "© Missing Piece ·
   Get your wedding invite from missingpieceinvites.com" line hidden.
   Not changed: parents' names, venue, times, dress code, the map link (a real Google Maps link of the venue), the
   slideshow photos, the small shop logos painted into the opening painting, the ring swing and the cake box. */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Ceremony (cards 2-5)
  hydrate: true,
  groom: ['Joshua'],
  bride: ['Vanessa'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Monday, 4th Feb 2026', '{-1:Day}, {-1:Do} {-1:Mon} {-1:YYYY}'],
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['@joshua8', '@{groomSlug}'],
    ['@vannesawilliam', '@{brideSlug}']
  ],
  // the big one-line names of the invitation card (70px) ran just past the edge of 360-px phones with a two-word name
  // and the opening names (one line each) may wrap
  css: ['@media (max-width:389px){[data-framer-name="Aaditya"] .framer-text,[data-framer-name="Veera"] .framer-text{font-size:18vw!important}}', '[data-framer-name="Heading + Lanterns"] [data-framer-name="Couple\'s names"] .framer-text{white-space:pre-wrap!important}']
};
