/* Vintage Car Save the Date (Missing Piece's "Save the date (City 2)" Framer template, a save-the-date page: Abhishek
   weds Kanika, six events all "Friday, March 9th 2026", Rambagh, Jaipur) - what wedding-link.js changes. Copied into
   the site as wedding-link.config.js. Framer pre-renders the page (3 screen-size versions) and React takes it over, so
   texts change only after React owns them (hydrate).
   Follows the link: the names in capitals at the top and at the end, the date on all six cards (the template printed
   one date for every event, so all six get the link's date) with its real weekday, tab title.
   Changes in tools\sites\vintage-car-save-the-date.json: neutral head title ("Save the Date") and description, no shop
   share picture or puzzle-piece tab icon. No RSVP, no links, no music, no countdown on this page.
   Not changed: venue ("Rambagh, Jaipur"), times, the "SAVE THE DATE" number plates and the shop logo painted on the
   two cars. */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // all six cards
  hydrate: true,
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: '{groom} & {bride} | Save the Date',
  rules: [
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}']
  ],
  // the names are one line each (white-space: pre); a long name ran off the phone screen, so it may wrap
  css: '[data-framer-name="Names + Lanterns 2"] h6.framer-text{white-space:pre-wrap!important}'
};
