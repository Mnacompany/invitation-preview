/* Meenaya (Missing Piece's South Indian Framer template, Vishu weds Kavya, six events 9-17 March 2026, Rambagh, Jaipur)
   - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   Framer pre-renders the page (several screen-size versions) and React takes it over, so texts change only after React
   owns them (hydrate). The countdown counts to the link's date (change in tools\sites\meenaya.json).
   The template printed "Friday" for every event; with a date in the link each event gets its own weekday:
   Mehendi 3 days before the Muhurtham, Haldi and Sangeet 2 days, Engagement 1 day, Reception 5 days after.
   Not changed: parents' names, venue, times, "Things to know". No picture has names or dates painted in. */
window.WL_CONFIG = {
  wedding: '2026-03-12',          // Muhurtham
  hydrate: true,
  groom: ['Vishu'],
  bride: ['Kavya'],
  title: '{groom} weds {bride} | Wedding Invitation',
  rules: [
    ['Friday, March 9th 2026', '{-3:Day}, {-3:Month} {-3:Do} {-3:YYYY}'],
    ['Friday, March 10th 2026', '{-2:Day}, {-2:Month} {-2:Do} {-2:YYYY}'],
    ['Friday, March 11th 2026', '{-1:Day}, {-1:Month} {-1:Do} {-1:YYYY}'],
    ['Friday, March 12th 2026', '{Day}, {Month} {Do} {YYYY}'],
    ['Friday, March 17th 2026', '{5:Day}, {5:Month} {5:Do} {5:YYYY}'],
    ['#abkan', '#{groomTag}Weds{brideTag}']
  ]
};
