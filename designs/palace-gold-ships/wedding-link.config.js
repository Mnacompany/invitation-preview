/* Palace Gold Ships (Missing Piece's "City 3" Framer template, Abhishek weds Kanika, six events in Goa / Mussoorie,
   March 2026) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (several screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). Names follow the link in the opening ("Abhishek weds Kanika") and on the invitation; hashtag
   #abkan becomes #GroomWedsBride; the tab title too.
   Dates: Haldi, Cocktail, Pre-wedding, Wedding and Reception all say "Friday, March 9th 2026" -> the link's date with
   its own weekday. The Mehendi card says "Monday, 4th Feb 2026" (33 days before the wedding in the template, and
   4 Feb 2026 was really a Wednesday); with a date in the link it is 2 days before the wedding (owner's choice: a
   month-early Mehendi looks wrong), with its real weekday, in the card's own style.
   The countdown counts to the link's date at 6 PM IST (change in tools\sites\palace-gold-ships.json).
   Changes in the sites json (always): RSVP WhatsApp -> 919714257330, the map button (was the shop's home page) ->
   Google Maps "Taj Exotica Resort Goa", the Instagram button (same) -> instagram.com, the footer's
   "(c) Missing Piece 2026 / Get your wedding invite from missingpieceinvites.com" hidden, the footer picture (shop
   address and logo painted in) hidden and the footer drawn in its night-sky colour instead, neutral tab title
   "Wedding Invitation" (was the shop's); head: description "Wedding invitation", share picture (the shop's advert),
   og:url, canonical link (also the one Framer adds
   while the page runs: siteCanonicalURL off in script_main) and the shop's JSON-LD removed, tab icons (the shop's puzzle logo) -> a small gold heart.
   Not changed: grandparents' and parents' names (Bajaj, Gupta), venues, times, things-to-know texts, the slideshow
   photos, logos painted into the artwork (garden, star sky). */
window.WL_CONFIG = {
  wedding: '2026-03-09',          // Wedding (and Haldi, Cocktail, Pre-wedding, Reception)
  hydrate: true,
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: ['{groom} weds {bride} | Wedding Invitation', 'Wedding Invitation'],
  rules: [
    ['Monday, 4th Feb 2026', '{-2:Day}, {-2:Do} {-2:Mon} {-2:YYYY}'],    // Mehendi: 2 days before
    ['Friday, March 9th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['#abkan', '#{groomTag}Weds{brideTag}']
  ]
};
