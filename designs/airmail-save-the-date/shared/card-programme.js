// An optional programme sits above a single-screen invitation. Leave the native
// gesture, name layout, calendar and music controls alone, even on a re-mount.
(() => {
  'use strict';
  let trigger, dialog, list, lastRows, activeSection, inline;
  const make = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const formatDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  function open() {
    if (!dialog || dialog.open) return;
    // The phone is an iframe in the editor. Keep keyboard focus in the field
    // being typed while the list repaints inside the phone.
    if (inline) dialog.setAttribute('open', '');
    else dialog.showModal();
    list.scrollTop = 0;
  }
  function visit(section) {
    activeSection = section;
    if (section === 'events') open();
    else if (dialog?.open) dialog.close();
  }
  // The preview shares a single scrollable programme across all the fields.
  // Scroll only that list, without moving the editor or taking keyboard focus.
  function revealEntry(index, field) {
    const name = list.querySelector('[data-ea-event-name="' + index + '"]');
    const row = name?.closest('li');
    if (!row) return;
    const key = field === 'desc' ? 'description' : field === 'mapsLink' ? 'mapLabel' : field;
    const target = row.offsetHeight <= list.clientHeight ? row :
      Array.from(row.querySelectorAll('[data-ea-event-field]')).find(el => el.dataset.eaEventField === key) || name;
    const box = target.getBoundingClientRect();
    const windowBox = list.getBoundingClientRect();
    if (box.top < windowBox.top || box.height > windowBox.height) list.scrollTop += box.top - windowBox.top;
    else if (box.bottom > windowBox.bottom) list.scrollTop += box.bottom - windowBox.bottom;
  }
  window.addEventListener('message', event => {
    if (!inline || !dialog || activeSection !== 'events' || event.source !== parent || event.origin !== location.origin) return;
    const message = event.data;
    if (message?.type !== 'everafter:programme-focus' || !Number.isInteger(message.index)) return;
    open();
    revealEntry(message.index, message.field);
  });
  function create(theme) {
    dialog = make('dialog');
    dialog.id = 'ea-celebrations';
    dialog.dataset.theme = theme;
    dialog.setAttribute('aria-labelledby', 'ea-programme-title');
    const header = make('header');
    const title = make('h2', 'Celebrations');
    title.id = 'ea-programme-title';
    const dismiss = make('button', '×');
    dismiss.type = 'button';
    dismiss.setAttribute('aria-label', 'Close celebrations');
    dismiss.onclick = () => dialog.close();
    header.append(title, dismiss);
    list = make('ol');
    list.tabIndex = 0;
    list.setAttribute('aria-label', 'Programme');
    dialog.append(header, list);
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
    document.body.append(dialog);
    trigger = make('button', 'Celebrations', 'ea-programme-trigger');
    trigger.dataset.theme = theme;
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.onclick = open;
  }
  function entry(event, index) {
    const row = make('li');
    row.dataset.eventId = event.id;
    const add = (tag, key, value, parent = row) => {
      if (!value) return;
      const el = make(tag, value);
      if (key === 'name') {
        el.dataset.eaEventName = index;
        el.dataset.eaEventId = event.id;
      } else {
        el.dataset.eaEventIndex = index;
        el.dataset.eaEventKey = event.id;
        el.dataset.eaEventField = key;
      }
      parent.append(el);
      return el;
    };
    const when = make('div', '', 'ea-when');
    if (event.date && Number.isFinite(Date.parse(event.date))) {
      add('time', 'date', formatDay.format(new Date(event.date + 'T00:00:00Z')), when).dateTime = event.date;
    }
    add('span', 'time', event.time, when);
    if (when.childElementCount) row.append(when);
    add('h3', 'name', event.name);
    add('p', 'venue', event.venue);
    add('p', 'address', event.address);
    add('p', 'description', event.desc);
    if (event.dress) {
      const attire = make('p', 'Dress · ');
      add('span', 'dress', event.dress, attire);
      row.append(attire);
    }
    if (/^https?:\/\//i.test(event.mapsLink)) {
      const link = add('a', 'mapLabel', 'Get directions');
      link.href = event.mapsLink;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return row;
  }
  function render(config, section, inBuilder) {
    inline = inBuilder;
    const events = config.sections?.events === false ? [] : config.events || [];
    const main = document.querySelector('main[data-scene]');
    const anchor = main || document.querySelector('.top-nav-bar');
    const available = events.some(e => e.name?.trim());
    main?.classList.toggle('ea-has-programme', available);
    if (!anchor || !available) {
      trigger?.remove();
      if (dialog?.open) dialog.close();
      dialog?.remove();
      trigger = dialog = list = lastRows = undefined;
      activeSection = section;
      return;
    }
    if (!dialog) create(main?.id || 'save-the-date');
    if (trigger.parentElement !== anchor) {
      if (main) main.append(trigger);
      else anchor.insertBefore(trigger, anchor.querySelector('.nav-right-actions'));
    }
    const changed = events.findIndex((row, i) => JSON.stringify(row) !== JSON.stringify(lastRows?.[i]));
    const top = list.scrollTop;
    const refreshed = changed !== -1 || lastRows?.length !== events.length;
    if (refreshed) {
      const fragment = document.createDocumentFragment();
      events.forEach((event, index) => { if (event.name?.trim()) fragment.append(entry(event, index)); });
      list.replaceChildren(fragment);
      list.scrollTop = top;
    }
    if (section !== activeSection || !lastRows || (inline && section === 'events' && refreshed && !dialog.open)) visit(section);
    if (inline && dialog.open && changed !== -1 && lastRows) {
      const field = Object.keys(events[changed]).find(key => events[changed][key] !== lastRows[changed]?.[key]);
      revealEntry(changed, field);
    }
    lastRows = events;
  }
  window.EACardProgramme = { render, visit };
})();
