// Without JavaScript, all inline sections remain readable.
(() => {
  const sections = [];
  const groups = [];

  // Keep one chronological list in the HTML so all news is readable without JavaScript.
  const newsList = document.querySelector('.news-list[data-visible-items]');
  if (newsList) {
    const limit = Number(newsList.dataset.visibleItems);
    const items = Array.from(newsList.querySelector('ul').children);
    const older = newsList.querySelector('#older-news');
    const earlier = newsList.querySelector('#earlier-news');

    // Each count includes everything behind the control, even nested entries.
    function fillArchive(panel, start, end) {
      const count = items.length - start;
      if (count <= 0) {
        panel.nextElementSibling.remove();
        panel.remove();
        return;
      }
      panel.querySelector('ul').append(...items.slice(start, end));
      panel.nextElementSibling.append(' (' + count + ')');
    }

    fillArchive(older, limit, 2 * limit);
    fillArchive(earlier, 2 * limit);
  }

  const advice = document.getElementById('more-advice');
  if (advice) {
    const count = advice.querySelectorAll(':scope > ul > li').length;
    advice.querySelector('.read-more').textContent = 'Show ' + count + ' more';
  }

  for (const button of document.querySelectorAll('main .inline-toggle[aria-controls]')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) continue;
    const summaryEnd = button.closest('.summary-end');
    const isNews = panel.classList.contains('news-more');
    const newsLabel = isNews ? button.textContent : '';
    const isQuestion = panel.classList.contains('lecture-question');
    const isReading = panel.classList.contains('extra-readings');
    const firstListEnd = isReading ? button.parentElement : null;
    const citations = isReading ? panel.querySelectorAll('li') : null;

    function setOpen(open) {
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      if (isNews) {
        button.textContent = open ? button.dataset.collapse : newsLabel;
      } else if (isQuestion) {
        button.textContent = open ? 'Hide question' : 'Question to ponder';
      } else if (isReading) {
        const count = citations.length;
        const end = open ? citations[count - 1] : firstListEnd;
        if (button.parentElement !== end) end.append(button);
        button.textContent = open ? 'Show less' : 'Show ' + count + ' more';
        button.setAttribute('aria-label', open ? 'Show less of the reading list' :
          button.textContent + (count === 1 ? ' reading' : ' readings'));
      } else if (summaryEnd) {
        // Keep a single control at the end of the currently visible summary.
        const end = open ? panel.querySelector('p:last-child') : summaryEnd;
        if (button.parentElement !== end) end.append(button);
        button.textContent = open ? 'Read less' : 'Read more';
      }
    }
    button.addEventListener('click', () => {
      const opening = panel.hidden;
      if (isNews && !opening) {
        // Reopening the archive should reveal only the next ten entries.
        for (const child of sections) {
          if (child.panel !== panel && panel.contains(child.panel)) child.setOpen(false);
        }
      }
      setOpen(opening);
      if (isNews) {
        if (!opening) button.scrollIntoView({ block: 'nearest' });
        else if (button.matches(':focus-visible')) panel.focus({ preventScroll: true });
      }
      // Keep focus when a control moves, without skipping the newly revealed text.
      if (summaryEnd || isReading) button.focus({ preventScroll: opening });
      syncGroups();
    });
    sections.push({ panel, isOpen: () => !panel.hidden, setOpen });
    const schedule = panel.closest('.lecture-schedule');
    const upcoming = isQuestion && panel.id === schedule?.dataset.upcomingQuestion;
    setOpen(upcoming);
    if (upcoming) connectNextLecture(schedule, button, setOpen);
    button.hidden = false;
  }

  // The topic menu is navigation, so page-wide expansion skips it.
  for (const panel of document.querySelectorAll('main details:not(.topic-index)')) {
    sections.push({
      panel,
      isOpen: () => panel.open,
      setOpen(open) { panel.open = open; }
    });
    panel.addEventListener('toggle', syncGroups);
  }

  // A partially open group offers to expand the remaining sections.
  function syncGroups() {
    for (const { button, items, suffix } of groups) {
      const expanded = String(items.every(item => item.isOpen()));
      if (button.getAttribute('aria-expanded') === expanded) continue;
      const action = expanded === 'true' ? 'Collapse all' : 'Expand all';
      button.textContent = action + suffix;
      if (button === pageToggle) button.setAttribute('aria-label', button.textContent + ' on this page');
      button.setAttribute('aria-expanded', expanded);
    }
  }

  function connectGroup(selector, items, suffix = '') {
    const button = document.querySelector(selector);
    if (!button || !items.length) return;
    groups.push({ button, items, suffix });
    button.setAttribute('aria-controls', items.map(item => item.panel.id).join(' '));
    button.addEventListener('click', () => {
      const expand = items.some(item => !item.isOpen());
      for (const item of items) item.setOpen(expand);
      syncGroups();
    });
    button.hidden = false;
  }

  const matching = name => sections.filter(item => item.panel.classList.contains(name));
  const readings = matching('extra-readings');
  connectGroup('.all-readings', readings, ' readings');
  connectGroup('.all-overviews', matching('publication-overview'), ' overviews');
  connectGroup('.all-descriptions', matching('topic-description'), ' descriptions');
  const pageToggle = document.querySelector('.page-toggle');
  connectGroup('.page-toggle', sections, ' sections');

  // Use the same designated question for both the initial state and the schedule shortcut.
  function connectNextLecture(schedule, button, setOpen) {
    const link = schedule.querySelector('.next-lecture');
    const row = button.closest('tr');
    const date = row?.querySelector('time');
    if (!link || !date) return;

    if (!row.id) row.id = 'next-lecture';
    row.tabIndex = -1;
    link.href = '#' + row.id;
    link.querySelector('span').textContent = date.textContent.trim();
    link.hidden = false;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      event.preventDefault();
      setOpen(true);
      syncGroups();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      row.focus({ preventScroll: true });
      // The sticky desktop header can wrap onto two lines on narrower screens.
      const header = document.querySelector('.site-header');
      const inset = header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
      window.scrollTo({
        top: window.scrollY + row.getBoundingClientRect().top - inset - 16,
        behavior: reduced ? 'auto' : 'smooth'
      });

      // Keep a soft golden tint visible during the jump, then let it fade.
      const tint = 'rgba(242, 202, 128, 0.18)';
      row.animate([
        { backgroundColor: tint },
        { backgroundColor: tint, offset: 0.35 },
        { backgroundColor: 'transparent' }
      ], 1500);
    });
  }

  // Both header tooltips support Escape, pointer hover and keyboard focus.
  for (const trigger of document.querySelectorAll('.page-toggle, .links-nav')) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && trigger.matches(':hover, :focus-visible')) {
        trigger.setAttribute('data-tip-dismissed', '');
      }
    });
    const resetTip = () => trigger.removeAttribute('data-tip-dismissed');
    trigger.addEventListener('pointerenter', resetTip);
    trigger.addEventListener('focus', resetTip);
  }

  // Keep the defense note within the viewport, including when the link wraps.
  for (const note of document.querySelectorAll('.defense-resource [role="tooltip"]')) {
    const group = note.parentElement;
    const link = group.querySelector('a');
    function showNote() {
      note.hidden = false;
      const box = group.getBoundingClientRect();
      const centered = box.left + (box.width - note.offsetWidth) / 2;
      const rightLimit = document.documentElement.clientWidth - note.offsetWidth - 12;
      note.style.left = Math.max(12, Math.min(centered, rightLimit)) - box.left + 'px';
      const fitsBelow = box.bottom + note.offsetHeight + 12 <= window.innerHeight;
      note.classList.toggle('above', !fitsBelow && box.top > note.offsetHeight + 12);
    }
    const hideNote = () => { note.hidden = true; };
    group.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') showNote();
    });
    group.addEventListener('pointerleave', hideNote);
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) showNote();
    });
    link.addEventListener('blur', hideNote);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') hideNote();
    });
    window.addEventListener('resize', () => { if (!note.hidden) showNote(); });
  }

  // Research and thesis references share the same hover and focus behavior.
  const references = document.querySelectorAll('[data-wiki-ref], [data-thesis-ref]');
  if (references.length) {
    let currentTip;
    function dismissTip() {
      if (currentTip) currentTip.hidden = true;
      currentTip = null;
    }

    for (const [index, link] of references.entries()) {
      const tip = document.createElement('span');
      tip.id = 'reference-tip-' + index;
      tip.className = 'thesis-ref-tip';
      tip.setAttribute('role', 'tooltip');
      tip.textContent = link.dataset.wikiRef
        ? link.dataset.wikiRef + ' · Wikipedia'
        : link.dataset.thesisRef + ' · PhD thesis · PDF page ' + link.hash.slice('#page='.length);
      tip.hidden = true;
      document.body.append(tip);
      link.setAttribute('aria-describedby', tip.id);

      function showTip(event) {
        if (event.pointerType === 'touch') return;
        dismissTip();
        currentTip = tip;
        tip.hidden = false;
        // Position near the hovered line even when a reference spans two lines.
        const lines = Array.from(link.getClientRects());
        const box = lines.find(r => event.clientY >= r.top && event.clientY <= r.bottom)
          || lines[0] || link.getBoundingClientRect();
        const left = box.left + (box.width - tip.offsetWidth) / 2;
        const limit = document.documentElement.clientWidth - tip.offsetWidth - 12;
        tip.style.left = Math.max(12, Math.min(left, limit)) + 'px';
        const fitsBelow = box.bottom + tip.offsetHeight + 8 <= window.innerHeight;
        tip.style.top = (fitsBelow ? Math.floor(box.bottom) : Math.ceil(box.top) - tip.offsetHeight) + 'px';
      }
      function leave(event) {
        if (currentTip === tip && !link.contains(event.relatedTarget) && event.relatedTarget !== tip) dismissTip();
      }
      link.addEventListener('pointerenter', showTip);
      link.addEventListener('pointerleave', leave);
      tip.addEventListener('pointerleave', leave);
      link.addEventListener('focus', event => {
        if (link.matches(':focus-visible')) showTip(event);
      });
      link.addEventListener('blur', leave);
      link.addEventListener('click', dismissTip);
    }
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') dismissTip();
    });
    window.addEventListener('resize', dismissTip);
    window.addEventListener('scroll', dismissTip, { passive: true });
  }

  // The Readings shortcut opens every reference without changing descriptions.
  // A topic link closes the menu before positioning the selected heading.
  function revealSection() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (id === 'readings') {
      for (const item of readings) item.setOpen(true);
      syncGroups();
    }
    const section = id === 'postal-address' ? document.getElementById('address-details')
      : target.closest('.assessment-detail, .postal-details, .topic-description, details.lecture-schedule');
    if (!section) return;
    section.open = true;
    if (section.classList.contains('topic-description')) {
      const menu = document.querySelector('.topic-index');
      if (menu) menu.open = false;
      const summary = section.querySelector('summary');
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'start' });
    }
  }

  // Clicking the same fragment twice does not fire a second hashchange.
  for (const link of document.querySelectorAll('.topic-index a, .course-jump a, .lecture-schedule a[href^="#"]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      if (link.hash === location.hash) revealSection();
    });
  }
  revealSection();
  syncGroups();
  window.addEventListener('hashchange', revealSection);
})();
