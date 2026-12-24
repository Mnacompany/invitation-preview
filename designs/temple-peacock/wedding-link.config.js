/* Temple Peacock (Missing Piece's "Meenaya 2" South Indian Framer template, Vignesh weds Nithya / "Nithiya",
   six events, Kaldan Samudhra Palace) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (3 screen-size versions) and React takes it over, so texts change only after React owns
   them (hydrate). Follows the link: both spellings of the bride's name, the groom, the five cards of the main day
   (Haldi, Sangeet, Engagement, Muhurtham, Reception - the template printed "Friday, March 9th 2026" on all five), the
   Mehendi card (the template put it 33 days earlier, "Monday, 4th Feb 2026"; here it is the day before), weekdays worked out
   again, hashtag, tab title, countdown (counts to the link's date, 00:00 UTC = 05:30 IST; change in the sites json).
   Changes in tools\sites\temple-peacock.json: RSVP WhatsApp -> 919714257330, the map button opens Google Maps for the
   venue and the Instagram button instagram.com (both pointed at the shop), neutral head title/description, no shop
   share picture or puzzle-piece tab icon, the shop's credit line and its own footer hidden (so its 3 page pre-loads
   no longer happen).
   Not changed: elders' and parents' names, venue, times, story, the six painted couple illustrations (no text), the
   shop's line and faint logos painted into the night-temple footer picture. */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Muhurtham (cards 2-6)
  hydrate: true,
  groom: ['Vignesh'],
  bride: ['Nithya', 'Nithiya'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Monday, 4th Feb 2026', '{-1:Day}, {-1:Do} {-1:Mon} {-1:YYYY}'],
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['#abkan', '#{groomTag}Weds{brideTag}']
  ],
  // the big one-line names of the invitation card (70px) ran just past the edge of 360-px phones with a two-word name
  css: '@media (max-width:389px){[data-framer-name="Aaditya"] .framer-text,[data-framer-name="Veera"] .framer-text{font-size:18vw!important}}'
};
