// Without JavaScript, all inline sections remain readable.
(() => {
  const readings = [];
  const overviews = [];

  for (const button of document.querySelectorAll('.inline-toggle[aria-controls]')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) continue;
    const isReading = panel.classList.contains('extra-readings');
    const isOverview = panel.classList.contains('publication-overview');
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
    button.addEventListener('click', () => setOpen(panel.hidden));
    if (isReading) readings.push({ button, panel, setOpen });
    if (isOverview) overviews.push({ button, panel, setOpen });
    setOpen(false);
    button.hidden = false;
  }

  function connectGroup(all, items, label) {
    if (!all || !items.length) return;
    function syncAll() {
      const open = items.every(item => !item.panel.hidden);
      all.textContent = (open ? 'Collapse all ' : 'Expand all ') + label;
      all.setAttribute('aria-expanded', String(open));
    }
    all.setAttribute('aria-controls', items.map(item => item.panel.id).join(' '));
    all.addEventListener('click', () => {
      const expand = items.some(item => item.panel.hidden);
      for (const item of items) item.setOpen(expand);
      syncAll();
    });
    for (const item of items) item.button.addEventListener('click', syncAll);
    syncAll();
    all.hidden = false;
  }

  connectGroup(document.querySelector('.all-readings'), readings, 'readings');
  connectGroup(document.querySelector('.all-overviews'), overviews, 'overviews');

  // The topic titles open native details elements, independently of the readings.
  const allDescriptions = document.querySelector('.all-descriptions');
  const topics = [...document.querySelectorAll('.topic-description')];
  if (allDescriptions && topics.length) {
    function syncDescriptions() {
      const open = topics.every(topic => topic.open);
      allDescriptions.textContent = open ? 'Collapse all descriptions' : 'Expand all descriptions';
      allDescriptions.setAttribute('aria-expanded', String(open));
    }
    allDescriptions.setAttribute('aria-controls', topics.map(topic => topic.id).join(' '));
    allDescriptions.addEventListener('click', () => {
      const expand = topics.some(topic => !topic.open);
      for (const topic of topics) topic.open = expand;
      syncDescriptions();
    });
    for (const topic of topics) topic.addEventListener('toggle', syncDescriptions);
    syncDescriptions();
    allDescriptions.hidden = false;
  }

  // Direct links should still reveal the address or an assessment explanation.
  function revealSection() {
    const target = document.getElementById(location.hash.slice(1));
    const section = target?.closest('.assessment-detail, .postal-details');
    if (section) section.open = true;
  }
  revealSection();
  window.addEventListener('hashchange', revealSection);
})();
