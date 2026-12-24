/* Balloon Hills (Missing Piece's "Mountain" Framer template, Abhishek weds Kanika, six events 7-11 March 2026,
   The Savoy, Mussoorie) - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (several screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). The opening flies the names in letter by letter (one element per letter, which a text rule
   cannot reach): a change in tools\sites\balloon-hills.json gives that component the link's names (WL.groom /
   WL.bride), so React draws them itself (Framer then prints a few yellow "recoverable error" warnings, as with any
   changed text there). The invitation's names, hashtag #BadriKiDulhania (-> #GroomWedsBride) and the tab title follow
   the rules below.
   The template printed "Friday" for every event; with a date in the link each event gets its own weekday:
   Mehendi 3 days before the Shaadi, Haldi and Cocktail 2 days, Pre-Wedding 1 day, Reception the day after.
   The countdown counts to the link's date at 6 PM IST (sites json).
   Changes in the sites json (always): RSVP WhatsApp -> 919714257330, the map plate (was the maker's other site) ->
   Google Maps "The Savoy Mussoorie", the Instagram plate (same) -> instagram.com, the "(c) Missing Piece 2025" footer
   line hidden, neutral tab title "Wedding Invitation" (was the shop's product title);
   head: description "Wedding invitation", share picture (the shop's advert), og:url, canonical link (also the one Framer adds
   while the page runs: siteCanonicalURL off in script_main) and the
   shop's JSON-LD removed, tab icons (the shop's puzzle logo) -> a small gold heart.
   Not changed: grandparents' and parents' names (Kapoor, Mittal), "Mittal family is excited...", venue, times,
   things-to-know texts, the slideshow photos. The shop's small logos painted into some pictures stay. */
window.WL_CONFIG = {
  wedding: '2026-03-10',          // Shaadi
  hydrate: true,
  groom: ['Abhishek'],
  bride: ['Kanika'],
  title: ['{groom} weds {bride} | Wedding Invitation', 'Wedding Invitation'],
  rules: [
    ['Friday, March 7th 2026', '{-3:Day}, {-3:Month} {-3:Do} {-3:YYYY}'],
    ['Friday, March 8th 2026', '{-2:Day}, {-2:Month} {-2:Do} {-2:YYYY}'],
    ['Friday, March 9th 2026', '{-1:Day}, {-1:Month} {-1:Do} {-1:YYYY}'],
    ['Friday, March 10th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['Friday, March 11th 2026', '{1:Day}, {1:Month} {1:Do} {1:YYYY}'],
    ['#BadriKiDulhania', '#{groomTag}Weds{brideTag}']
  ]
};
