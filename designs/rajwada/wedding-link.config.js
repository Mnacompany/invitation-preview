/* Rajwada Palace (Wedvo "Rajwada", Ananya & Aarav, 20-21 May 2027, Udaipur) - what wedding-link.js changes.
   Copied into the site as wedding-link.config.js.
   The page is written by js\rj.js from one data object (window.__RJ_SAMPLE); a change in tools\sites\rajwada.json calls
   WLV(data) before that: names (hero, families, tab title) and the wedding date and five ceremony dates, all moved by
   the same number of days (the page works out the weekday itself). No picture has a name or date painted in.
   Also changed there: neutral words for link previews, the shop's address out, and the curtain opening shows every time
   (inside another page the template shows it only once per visit).
   Not changed: parents, towns, venue, times, photos.
   RSVP: the template sent nothing; WLRSVP opens WhatsApp to 919714257330 with the guest's answers (not tested on the
   page - owner's rule). */
(function () {
  window.WL_CONFIG = { wedding: '2027-05-21' };

  window.WLV = function (D) {
    var W = window.WL;
    if (!W || !W.active || !D) return;
    if (W.groom) D.groom = W.groom;
    if (W.bride) D.bride = W.bride;
    D.iso = W.d(D.iso);
    (D.events || []).forEach(function (e) { e.date = W.d(e.date); });
  };

  window.WLRSVP = function (who, answer, guests, wish) {
    try {
      var W = window.WL || {}, couple = [W.bride, W.groom].filter(Boolean).join(' & ');
      var lines = ['RSVP' + (couple ? ' - ' + couple + ' wedding' : ''), 'Name: ' + who, 'Reply: ' + answer];
      if (guests) lines.push('Guests: ' + guests);
      if (wish) lines.push('Wishes: ' + wish);
      window.open('https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    } catch (e) { /* the card still thanks the guest */ }
  };
})();
