// Without JavaScript, all inline sections remain readable.
(() => {
  const sections = [];
  const groups = [];

  for (const button of document.querySelectorAll('main .inline-toggle[aria-controls]')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) continue;
    const isReading = panel.classList.contains('extra-readings');
    const count = isReading ? panel.querySelectorAll('li').length : 0;

    function setOpen(open) {
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      if (isReading) {
        button.textContent = open ? 'Show less' : 'Show ' + count + ' more';
        button.setAttribute('aria-label', open ? 'Show less of the reading list' :
          button.textContent + (count === 1 ? ' reading' : ' readings'));
      } else if (panel.classList.contains('thesis-more')) {
        button.textContent = open ? 'Read less' : 'Read more';
      }
    }
    button.addEventListener('click', () => {
      setOpen(panel.hidden);
      syncGroups();
    });
    sections.push({ panel, isOpen: () => !panel.hidden, setOpen });
    setOpen(false);
    button.hidden = false;
  }

  // The topic menu is navigation. Leave its open/closed state to the reader.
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
  connectGroup('.all-readings', matching('extra-readings'), ' readings');
  connectGroup('.all-overviews', matching('publication-overview'), ' overviews');
  connectGroup('.all-descriptions', matching('topic-description'), ' descriptions');
  const pageToggle = document.querySelector('.page-toggle');
  connectGroup('.page-toggle', sections, ' sections');

  // The immediate tooltip uses the same wording as the accessible label.
  if (pageToggle) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && pageToggle.matches(':hover, :focus-visible')) {
        pageToggle.setAttribute('data-tip-dismissed', '');
      }
    });
    const resetTip = () => pageToggle.removeAttribute('data-tip-dismissed');
    pageToggle.addEventListener('pointerenter', resetTip);
    pageToggle.addEventListener('focus', resetTip);
  }

  // Direct links should still reveal the address or an assessment explanation.
  function revealSection() {
    const target = document.getElementById(location.hash.slice(1));
    const section = target?.closest('.assessment-detail, .postal-details');
    if (section) section.open = true;
  }
  revealSection();
  syncGroups();
  window.addEventListener('hashchange', revealSection);
})();
