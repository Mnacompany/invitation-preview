/* Airmail Save the Date (Everafter "Postmark" template: engagement save-the-date, Naina & Veer, 12 November 2028,
   5:00 PM, Taj Fort Aguada, Candolim, Goa; bride first) - what wedding-link.js changes. Copied into the site as
   wedding-link.config.js.
   The one screen is written by postmark.js from the template's defaults; a change in tools\sites\airmail-save-the-date.json
   calls WLPOST(config) at the start of renderPostmark: the couple's names on the postcard, the date (= the link's date,
   it is the engagement day) and the "Save to calendar" file (title, file name, start time) follow the link.
   The tab title is neutral without values; the calendar file no longer names the shop.
   Not changed: "We're engaged!", "Save the date", the time (5:00 PM), Taj Fort Aguada, Candolim, Goa, the note and the
   map link; no picture has text painted in. No form or RSVP on this design. */
window.WL_CONFIG = {
  wedding: '2028-11-12',          // the engagement day (only date on the page)
  groom: ['Veer'],
  bride: ['Naina'],
  title: '{bride} & {groom} \u00b7 Engagement'
};

window.WLPOST = function (config) {
  var W = window.WL;
  if (!W || !W.active || !config || !config.couple) return config;
  var c = Object.assign({}, config.couple);
  if (W.bride) c.bride = W.bride;
  if (W.groom) c.groom = W.groom;
  if (W.date) c.date = W.date;
  return Object.assign({}, config, { couple: c });
};
