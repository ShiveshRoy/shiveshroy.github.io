// Without JavaScript, all inline sections remain readable.
(() => {
  const all = document.querySelector('.all-readings');
  const readings = [];

  function syncAll() {
    if (!all || !readings.length) return;
    const open = readings.every(item => !item.panel.hidden);
    all.textContent = open ? 'Collapse all readings' : 'Expand all readings';
    all.setAttribute('aria-expanded', String(open));
  }

  for (const button of document.querySelectorAll('.inline-toggle')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) continue;
    const isReading = panel.classList.contains('extra-readings');
    const count = isReading ? panel.querySelectorAll('li').length : 0;

    function setOpen(open) {
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      button.textContent = isReading
        ? (open ? 'Show less' : 'Show ' + count + ' more')
        : (open ? 'Read less' : 'Read more');
      if (isReading) {
        button.setAttribute('aria-label', open ? 'Show less of the reading list' :
          button.textContent + (count === 1 ? ' reading' : ' readings'));
      }
    }
    button.addEventListener('click', () => {
      setOpen(panel.hidden);
      if (isReading) syncAll();
    });
    if (isReading) readings.push({ panel, setOpen });
    setOpen(false);
    button.hidden = false;
  }

  if (all && readings.length) {
    all.setAttribute('aria-controls', readings.map(item => item.panel.id).join(' '));
    all.addEventListener('click', () => {
      const expand = readings.some(item => item.panel.hidden);
      for (const item of readings) item.setOpen(expand);
      syncAll();
    });
    syncAll();
    all.hidden = false;
  }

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
