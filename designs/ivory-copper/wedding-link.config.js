/* Ivory Copper (template couple Vijay & Vasumathi, The Wedding Day Friday 4 December 2026,
   Grand Reception Sunday 6 December 2026, Hyderabad) - what wedding-link.js changes. Copied into the site as
   wedding-link.config.js.
   Follows the link: the names everywhere (hero wordmark and names, formal card, save the date, thank-you, calendar
   entries, photo descriptions), the gold "VV" monogram on the seal, hero and cards (drawn again with the new initials)
   and the tab icon (it showed "HR", another couple's initials; now the couple's initials - the template's "VV" when the
   link has no names), every date (seal date "04 · 12 · 2026", hero "04 · DECEMBER · 2026", formal card and both
   celebration cards with weekday and day, "4 – 6 December 2026", the save-the-date month calendar, the countdown,
   Google Calendar entries; the reception stays two days after the wedding) and the tab title.
   Code changes are in tools\sites\ivory-copper.json: the bundle's couple, events and date blocks pass through WL_SITE
   below; the formal card shows each day's own month; neutral head texts for link previews; the maker's credit ("Made
   with love by ...") and the /admin pages are left out; the RSVP no longer calls the maker's database
   (address and key removed): WLRSVP below opens WhatsApp to 919714257330 with the guest's answers (not tested -
   owner's rule).
   Not changed: venues, the couple's photos and pencil sketch, the share picture (no names on it). */
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
    'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY = 864e5, WEDDING = Date.UTC(2026, 11, 4), RECEPTION = Date.UTC(2026, 11, 6);
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function at(t) { var W = window.WL; return new Date(t + ((W && W.shift) || 0) * DAY); }
  function initial(s) { return (Array.from ? Array.from(s) : s.split(''))[0].toUpperCase(); }
  function initials() {
    var W = window.WL || {};
    return [initial(W.groom || 'Vijay'), initial(W.bride || 'Vasumathi')];
  }

  window.WL_SITE = {
    // Kd = the couple: a name from the link replaces the first, short and display name
    couple: function (m) {
      var W = window.WL;
      if (W && W.groom) m.groom.name = m.groom.shortName = m.groom.displayName = W.groom;
      if (W && W.bride) m.bride.name = m.bride.shortName = m.bride.displayName = W.bride;
      return m;
    },
    // ct = the two celebrations: date, start, weekday, day and month move with the link's date
    events: function (list) {
      var W = window.WL;
      if (!W || !W.shift) return list;
      list.forEach(function (e) {
        e.date = W.d(e.date); e.start = W.d(e.start);
        var d = new Date(e.date + 'T00:00:00Z');
        e.day = DAYS[d.getUTCDay()]; e.dayNumber = d.getUTCDate(); e.month = MONTHS[d.getUTCMonth()];
      });
      return list;
    },
    // it = the wedding date written out: seal, hero, month calendar, countdown end text, date range
    date: function (u) {
      var W = window.WL;
      if (!W || !W.shift) return u;
      var w = at(WEDDING), r = at(RECEPTION);
      var D = w.getUTCDate(), M = w.getUTCMonth(), Y = w.getUTCFullYear();
      u.dotted = pad(D) + ' · ' + pad(M + 1) + ' · ' + Y;
      u.hero = pad(D) + ' · ' + MONTHS[M].toUpperCase() + ' · ' + Y;
      u.month = MONTHS[M]; u.year = Y; u.full = D + ' ' + MONTHS[M] + ' ' + Y;
      var rD = r.getUTCDate(), rM = r.getUTCMonth(), rY = r.getUTCFullYear();
      u.range = rM === M ? D + ' – ' + rD + ' ' + MONTHS[M] + ' ' + Y
        : rY === Y ? D + ' ' + MONTHS[M] + ' – ' + rD + ' ' + MONTHS[rM] + ' ' + Y
          : D + ' ' + MONTHS[M] + ' ' + Y + ' – ' + rD + ' ' + MONTHS[rM] + ' ' + rY;
      return u;
    },
    // "wedding on the 4th" (screen-reader label of the month calendar; the template always wrote "th")
    suffix: function (n) {
      if (n % 100 >= 11 && n % 100 <= 13) return 'th';
      return ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
    }
  };

  window.WL_CONFIG = {
    wedding: '2026-12-04',          // The Wedding Day (Friday); the Grand Reception is two days later
    groom: ['Vijay'],
    bride: ['Vasumathi'],
    title: ['{groom} & {bride} | Wedding Invitation', '{groom} & Vasumathi | Wedding Invitation',
      'Vijay & {bride} | Wedding Invitation'],
    dateAttrs: []                   // every dateTime comes from the data WL_SITE.events already moves
  };

  // The RSVP form's answers as a WhatsApp message (the original wrote them into the maker's database).
  var TITLES = { wedding: 'The Wedding Day', 'vratham-reception': 'Grand Reception' };
  window.WLRSVP = function (f) {
    try {
      var W = window.WL || {}, yes = f.attendance === 'accept';
      var lines = ['RSVP - ' + (W.groom || 'Vijay') + ' & ' + (W.bride || 'Vasumathi') + ' wedding',
        'Name: ' + String(f.guestName || '').trim(), 'Attending: ' + (yes ? 'Yes' : 'No')];
      if (yes) {
        lines.push('Guests: ' + f.guestCount);
        lines.push('Celebrations: ' + (f.events || []).map(function (id) { return TITLES[id] || id; }).join(', '));
      }
      if (String(f.message || '').trim()) lines.push('Message: ' + String(f.message).trim());
      var url = 'https://wa.me/919714257330?text=' + encodeURIComponent(lines.join('\n'));
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else location.href = url;
    } catch (e) { /* the form still thanks the guest */ }
    return Promise.resolve();
  };

  // The gold monogram (wedding-logo-gold.webp, a ribbon-letter "VV"), drawn again with the new initials: two gold
  // italic capitals, the first higher on the left, the second lower on the right, with a thin ribbon swash.
  function monogram(fontName) {
    var c = document.createElement('canvas'), x, L = initials();
    c.width = 640; c.height = 560;
    x = c.getContext('2d');
    var gold = x.createLinearGradient(80, 60, 560, 520);
    gold.addColorStop(0, '#f6dc86'); gold.addColorStop(0.35, '#d6a634'); gold.addColorStop(0.6, '#f0c95a');
    gold.addColorStop(0.85, '#b07a1c'); gold.addColorStop(1, '#e2b54a');
    x.lineCap = 'round';
    // ribbon swash behind the letters
    x.strokeStyle = gold; x.lineWidth = 9;
    x.beginPath(); x.moveTo(118, 300); x.bezierCurveTo(40, 150, 200, 40, 300, 92);
    x.bezierCurveTo(350, 118, 330, 160, 300, 160); x.stroke();
    x.lineWidth = 5;
    x.beginPath(); x.moveTo(300, 160); x.bezierCurveTo(400, 166, 470, 150, 560, 120); x.stroke();
    x.shadowColor = 'rgba(90,50,5,.45)'; x.shadowBlur = 6; x.shadowOffsetX = 2; x.shadowOffsetY = 4;
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = 'italic 400 400px ' + fontName;
    x.fillText(L[0], 236, 420, 290);
    x.shadowColor = 'rgba(70,35,0,.55)'; x.shadowBlur = 10; x.shadowOffsetX = -3; x.shadowOffsetY = 3;
    x.fillText(L[1], 418, 500, 290);
    try { return c.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function icon() {
    var L = initials();
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" ' +
      'fill="#4A071B"/><circle cx="32" cy="32" r="27" fill="none" stroke="#C6A15B"/><text x="32" y="41" ' +
      'text-anchor="middle" fill="#F7F0E4" font-family="Georgia" font-size="25">' + L[0] + L[1] + '</text></svg>';
    var l = document.querySelector('link[rel="icon"]');
    if (l) l.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg));
  }

  function pictures() {
    var W = window.WL;
    if (!W) return setTimeout(pictures, 20);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', icon); else icon();
    if (!(W.groom || W.bride)) return;
    var st = document.createElement('style');
    st.setAttribute('data-wedding-link', '');
    function paint(fontName) {
      var logo = monogram(fontName);
      if (logo) st.textContent = 'img[src$="wedding-logo-gold.webp"]{object-position:-99999px 0!important;' +
        'background:url("' + logo + '") center/contain no-repeat!important}';
    }
    paint('Georgia, "Times New Roman", serif');
    (document.head || document.documentElement).appendChild(st);
    // once the page's own Cormorant Garamond italic has loaded, draw the letters again in it
    window.addEventListener('load', function () {
      if (!document.fonts || !document.fonts.load) return;
      document.fonts.load('italic 400 100px "Cormorant Garamond"').then(function (f) {
        if (f && f.length) paint('"Cormorant Garamond", Georgia, serif');
      }, function () { /* keep the first drawing */ });
    });
  }
  pictures();
})();
