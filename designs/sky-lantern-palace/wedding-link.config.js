/* Sky Lantern Palace (Missing Piece's "City" Framer template, Abhishek weds Kanika, six events 9-17 March 2026,
   Rambagh, Jaipur) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (several screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). Names follow the link in the opening (ABHISHEK / WEDS / KANIKA) and on the invitation; hashtag
   #abkan becomes #GroomWedsBride; the tab title too.
   The template printed "Friday" for every event; with a date in the link each event gets its own weekday:
   Mehendi 3 days before the Shaadi, Haldi and Cocktail 2 days, Engagement 1 day, Reception 5 days after.
   The countdown counts to the link's date at 6 PM IST (change in tools\sites\sky-lantern-palace.json).
   Changes in the sites json (always): RSVP WhatsApp -> 919714257330, the map button (was the maker's other site) ->
   Google Maps "Rambagh Palace Jaipur", the Instagram button (same) -> instagram.com, the "(c) Missing Piece 2025"
   footer line hidden, neutral tab title "Wedding Invitation" (was the shop's product title);
   head: description "Wedding invitation", share picture (the shop's advert), og:url, canonical link (also the one Framer adds
   while the page runs: siteCanonicalURL off in script_main) and the
   shop's JSON-LD removed, tab icons (the shop's puzzle logo) -> a small gold heart.
   Not changed: grandparents' and parents' names, venue, times, things-to-know texts, the slideshow photos. The shop's
   small logos painted into some pictures stay. */
window.WL_CONFIG = {
  wedding: '2026-03-12',          // Shaadi
  hydrate: true,
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: ['{groom} weds {bride} | Wedding Invitation', 'Wedding Invitation'],
  rules: [
    ['Friday, March 9th 2026', '{-3:Day}, {-3:Month} {-3:Do} {-3:YYYY}'],
    ['Friday, March 10th 2026', '{-2:Day}, {-2:Month} {-2:Do} {-2:YYYY}'],
    ['Friday, March 11th 2026', '{-1:Day}, {-1:Month} {-1:Do} {-1:YYYY}'],
    ['Friday, March 12th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['Friday, March 17th 2026', '{5:Day}, {5:Month} {5:Do} {5:YYYY}'],
    ['#abkan', '#{groomTag}Weds{brideTag}']
  ]
};
