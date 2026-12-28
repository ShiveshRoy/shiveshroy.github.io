// Only the homepage contains multiple destinations from the main navigation.
(() => {
  const nav = document.querySelector('.site-nav');
  const home = nav.querySelector('a[href="#top"]');
  const publications = nav.querySelector('a[href="#publications"]');
  const contact = nav.querySelector('a[href="#emails"]');
  const papers = document.getElementById('publications');
  const emails = document.getElementById('emails');
  const root = document.documentElement;
  let current = home;
  let pending = false;

  function update() {
    pending = false;
    const edge = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 2;
    const papersTop = papers.getBoundingClientRect().top;
    const contactTop = emails.getBoundingClientRect().top;
    // The short Contact section usually cannot scroll up to the sticky header.
    const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    let active = home;
    if (window.scrollY > 0) {
      // On tall screens the final two links can share a scroll position.
      if (bottom && location.hash === '#publications' && papersTop >= edge - 4) {
        active = publications;
      } else if (bottom || contactTop <= Math.max(edge, window.innerHeight * .7)) {
        active = contact;
      } else if (papersTop <= edge) {
        active = publications;
      }
    }
    if (active === current) return;
    current.removeAttribute('aria-current');
    active.setAttribute('aria-current', active === home ? 'page' : 'location');
    current = active;
  }

  function requestUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('pageshow', requestUpdate);
  window.addEventListener('hashchange', requestUpdate);
  if ('ResizeObserver' in window) {
    new ResizeObserver(requestUpdate).observe(document.querySelector('main'));
  }
  update();
})();
