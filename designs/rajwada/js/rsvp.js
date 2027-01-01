/* Rajwada: the guest reply (RSVP) - name, coming or not, how many, a wish - in the palace's carved window (css/rsvp.css).
   Abhishek, 2026-12-12: "rajwada theme me rsvp jodna h accha design bna ke add kro usko", then, of three designs, "2 ko live kro".
   The reply goes to the couple's Guest replies page (window.__WV_RSVP, set only once the invitation is paid). In the editor,
   the gallery and an unpaid preview the thank-you shows and nothing is sent.
   Words: t.rsvp* and t.r* of the sample (wv-sample.js), with the client's own laid over them (wv-data.js). */
(function () {
  var sec = document.querySelector('.rj-rsvp');
  if (!sec) return;
  /* The parts a client can remove or move are listed in themes/rajwada/sections.json, which the older versions share and
     which has no RSVP: this version adds its own line, here for the invitation and in form.js for the editor. */
  var parts = window.__WV_SECTIONS;
  if (parts && !parts.rsvp) parts.rsvp = { id: 'rsvp', label: 'RSVP (guest reply card)', css: '.rj-rsvp' };

  var D = window.__RJ || window.__RJ_SAMPLE || {}, T = D.t || {};
  function $(s) { return sec.querySelector(s); }
  function has(v) { return v != null && String(v).trim() !== ''; }
  function txt(s, v) { var e = $(s); e.textContent = has(v) ? String(v) : ''; e.hidden = !has(v); }
  var calm = !!window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- the words ---- */
  var YES = has(T.rYes) ? T.rYes : 'Joyfully accept', NO = has(T.rNo) ? T.rNo : 'Regretfully decline';
  txt('.rj-rsvp__top', T.rsvpTop); txt('.rj-rsvp__title', T.rsvpTitle); txt('.rj-rsvp__sub', T.rsvpSub);
  txt('.rj-rsvp__yes', YES); txt('.rj-rsvp__no', NO); txt('.rj-rsvp__guests', T.rGuests);
  txt('.rj-rsvp__send', has(T.rSend) ? T.rSend : 'Send reply');
  txt('.rj-rsvp__thanks', T.rThanks); txt('.rj-rsvp__again', has(T.rAgain) ? T.rAgain : 'Change reply');
  var form = $('.rj-rsvp__form'), done = $('.rj-rsvp__done'), name = $('.rj-rsvp__name'), wish = $('.rj-rsvp__wish');
  var row = $('.rj-rsvp__count'), out = row.querySelector('output'), err = $('.rj-rsvp__err');
  name.placeholder = has(T.rName) ? T.rName : 'Your name'; name.setAttribute('aria-label', name.placeholder);
  wish.placeholder = has(T.rMsg) ? T.rMsg : 'A wish for the couple (optional)'; wish.setAttribute('aria-label', wish.placeholder);
  $('.rj-rsvp__pick').setAttribute('aria-label', has(T.rsvpTitle) ? T.rsvpTitle : 'Will you join us?');

  /* ---- the form ---- */
  var count = 1, busy = false;
  function answer() { var c = form.querySelector('input[name="rjAtt"]:checked'); return c ? c.value : ''; }
  function said(s, v) { return $(s).textContent.trim() || v; }   /* as the card says it, also after the client changed it by tapping */
  function fail(msg, el) { err.textContent = msg; err.hidden = false; if (el) el.focus(); }
  form.addEventListener('change', function () { err.hidden = true; row.hidden = answer() !== 'Yes'; });
  form.addEventListener('input', function () { err.hidden = true; });
  row.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-step]'); if (!b) return;
    count = Math.max(1, Math.min(20, count + Number(b.getAttribute('data-step')))); out.textContent = count;
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    var who = name.value.trim(), a = answer();
    if (!who) return fail('Please write your name.', name);
    if (!a) return fail('Please choose “' + said('.rj-rsvp__yes', YES) + '” or “' + said('.rj-rsvp__no', NO) + '”.');
    if (!window.__WV_RSVP) { if (window.WLRSVP) window.WLRSVP(who, said(a === 'Yes' ? '.rj-rsvp__yes' : '.rj-rsvp__no', a), a === 'Yes' ? count : 0, wish.value.trim()); return thank(a); }
    /* the thank-you waits until the reply is really saved; if it is not, the guest is told and can send it again */
    hold(true);
    var stop = window.AbortController ? new AbortController() : null, late = setTimeout(function () { if (stop) stop.abort(); }, 25000);
    var lost = function (r) { clearTimeout(late); hold(false); fail('Your reply did not go through. ' + (r && r.status ? 'Please try again in a few minutes.' : 'Please check your internet and try again.')); };
    var o = { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: who, attendingStatus: a, numberOfGuests: a === 'Yes' ? count : 0, message: wish.value.trim() }) };
    if (stop) o.signal = stop.signal;
    fetch(window.__WV_RSVP, o).then(function (r) { if (!r.ok) return lost(r); clearTimeout(late); hold(false); thank(a); }, lost);
  });
  function hold(on) { busy = on; err.hidden = true; sec.classList.toggle('is-busy', on); $('.rj-rsvp__send').setAttribute('aria-disabled', on ? 'true' : 'false'); }
  function thank(a) {
    var line = a === 'Yes' ? T.rThanksYes : T.rThanksNo;
    txt('.rj-rsvp__line', line); if (!has(T.rThanks) && !has(line)) txt('.rj-rsvp__thanks', 'Thank you!');   /* a guest always sees that it went */
    form.hidden = true; done.hidden = false; sec.classList.add('is-sent');
    if (a === 'Yes') shower();
    show(done);
  }
  $('.rj-rsvp__again').addEventListener('click', function () { done.hidden = true; form.hidden = false; sec.classList.remove('is-sent'); show(name); });
  /* the card gets shorter or taller: what matters now is brought back on screen if it slipped off */
  function show(el) {
    var r = el.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight - 20) $('.rj-rsvp__card').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: $('.rj-rsvp__card').offsetHeight < window.innerHeight ? 'center' : 'start' });
  }

  /* ---- rose petals on a "yes" ---- */
  function shower() {
    var box = $('.rj-rsvp__petals'); if (calm) return;
    box.textContent = '';
    for (var i = 0; i < 16; i++) {
      var p = document.createElement('img');
      p.src = 'media/rose_petal-' + (i % 6) + '.webp?v=2026-10-24a'; p.alt = ''; p.className = 'rj-petal';
      p.style.left = (4 + Math.random() * 92).toFixed(1) + '%';
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 80).toFixed(0) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 720).toFixed(0) + 'deg');
      p.style.animationDelay = (Math.random() * 0.9).toFixed(2) + 's';
      p.style.animationDuration = (2.6 + Math.random() * 1.4).toFixed(2) + 's';
      box.appendChild(p);
    }
    setTimeout(function () { box.textContent = ''; }, 5200);
  }
})();
