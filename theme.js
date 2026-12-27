/* Dark mode is the default. A choice persists only on this browser. */
(() => {
  const root = document.documentElement;
  const key = 'academic-site-theme';
  let preference;
  try {
    preference = window.localStorage.getItem(key);
  } catch (error) {
    // The website remains usable if browser storage is unavailable.
  }
  if (preference === 'light' || preference === 'dark') {
    root.dataset.theme = preference;
  }
  function initializeToggle() {
    const buttons = document.querySelectorAll('[data-theme-toggle], .theme-toggle');
    if (!buttons.length) return;
    function updateButtons() {
      const light = root.dataset.theme === 'light';
      for (const button of buttons) {
        button.hidden = false;
        button.textContent = light ? 'Dark mode' : 'Light mode';
        button.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
      }
    }
    updateButtons();
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try {
          window.localStorage.setItem(key, next);
        } catch (error) {
          // The theme still changes for the present page.
        }
        updateButtons();
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeToggle, { once: true });
  } else {
    initializeToggle();
  }
})();
