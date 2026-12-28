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
        ? (open ? 'Fewer readings' : 'More readings (' + count + ')')
        : (open ? 'Read less' : 'Read more');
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

  // Preserve direct links to individual assessment headings.
  function revealAssessment() {
    const target = document.getElementById(location.hash.slice(1));
    const section = target?.closest('.assessment-detail');
    if (section) section.open = true;
  }
  revealAssessment();
  window.addEventListener('hashchange', revealAssessment);
})();
