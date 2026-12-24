/* Ruby Ring Box (Everafter "Sargam" template, Aanya & Rohan, 13-14 December 2026, Suvarna Haveli, Jaipur; bride first)
   - what wedding-link.js changes. Copied into the site as wedding-link.config.js.
   The page is written by sargam.js / chapters.js from one defaults object in config.js; a change in
   tools\sites\ruby-ring-box.json calls WLSARGAM(defaults) right after that object is made: the couple's names (hero,
   invitation card, folio monogram, closing, RSVP message, calendar), the hashtag, the wedding date (hero, invitation
   card, Google Calendar link and the .ics file) = the link's date, and the four event cards' dates (Mehendi & Haldi and
   Sangeet the day before, the Wedding and the Reception on the day) move with it.
   RSVP: the shop's page only said "This is a preview; no RSVP has been sent" in a copy; changes in the sites json make
   "Send my reply" open WhatsApp to 919714257330 with the guest's answers (the shop's own WhatsApp mode), and the notes
   under the button no longer call it a sample (not tested - owner's rule). The shop's server is never asked (the page
   always runs in demo mode, so its /api/ addresses are not used).
   Not changed: the parents' names (Malhotra, Mehta), Suvarna Haveli and the event venues, times, the story and the
   photos; no picture or film has names or dates painted in. */
window.WL_CONFIG = {
  wedding: '2026-12-14',          // The Wedding (4 PM) and The Reception; Mehendi & Haldi and Sangeet the day before
  groom: ['Rohan'],
  bride: ['Aanya'],
  title: '{bride} & {groom} \u00b7 Wedding Invitation',
  dateAttrs: [],                  // the event cards' <time datetime> is written from the moved data already
  rules: [
    ['#AanyaWedsRohan', '#{brideTag}Weds{groomTag}']
  ]
};

window.WLSARGAM = function (D) {
  var W = window.WL;
  if (!W || !W.active || !D || !D.couple) return;
  if (W.bride) D.couple.bride = W.bride;
  if (W.groom) D.couple.groom = W.groom;
  if (typeof D.couple.hashtag === 'string') D.couple.hashtag = W.t(D.couple.hashtag);
  if (!W.date) return;
  D.couple.date = W.date;
  (D.events || []).forEach(function (e) { if (typeof e.date === 'string') e.date = W.d(e.date); });
};
