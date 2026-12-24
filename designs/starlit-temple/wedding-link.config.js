/* Starlit Temple (Missing Piece's "Ayodhya" Framer template, Abhishek weds Kanika, six events, JW Mariott, Mussoorie)
   - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (three screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). The names follow the link in the opening (ABHISHEK / WEDS / KANIKA, capitals) and on the
   invitation; hashtag #abkan becomes #GroomWedsBride; the tab title too.
   The template gives all six cards one date without a year ("Thursday, January 25th"), so all six show the link's
   date with its own weekday. The countdown counts to the link's date at 6 PM IST (change in tools\sites\
   starlit-temple.json; the template counted to 10 Mar 2026 05:30 IST, already past).
   Changes in the sites json (always): RSVP WhatsApp -> 919714257330, the map arrow (was the shop's home page) ->
   Google Maps "JW Marriott Mussoorie", the Instagram button (was the shop's home page) -> instagram.com, neutral tab
   title "Wedding Invitation" (was the shop's), the footer painting (shop advert "Get your wedding invite /
   missingpieceinvites.com" painted in) hidden and the footer closed after the countdown; head: description "Wedding invitation", share picture (the shop's advert), og:url, canonical link (also the one Framer adds
   while the page runs: siteCanonicalURL off in script_main) and the
   shop's JSON-LD removed, tab icons (the shop's puzzle logo) -> a small gold heart.
   Not changed: grandparents' and parents' names (Kapoor, Mittal), venue, times, things-to-know texts, the slideshow
   photos (a real couple). The shop's small logos painted into the opening and sky paintings stay. */
window.WL_CONFIG = {
  wedding: '2026-03-10',          // the countdown's day; the cards give no year
  hydrate: true,
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: ['{groom} weds {bride} | Wedding Invitation', 'Wedding Invitation'],
  rules: [
    ['Thursday, January 25th', '{Day}, {Month} {Do}'],
    ['#abkan', '#{groomTag}Weds{brideTag}']
  ]
};
