// Keep the obfuscated addresses readable without JavaScript and in print.
(() => {
  const template = document.getElementById('email-controls');
  for (const row of document.querySelectorAll('[data-email-kind]')) {
    const kind = row.dataset.emailKind;
    const fallback = row.querySelector('.email-fallback');
    const controls = template.content.cloneNode(true);
    const reveal = controls.querySelector('.email-reveal');
    const address = controls.querySelector('.email-address');
    const copy = controls.querySelector('.email-copy');
    const status = controls.querySelector('.email-status');
    let reset;

    reveal.setAttribute('aria-label', 'Show ' + kind + ' email');
    copy.title = 'Copy ' + kind + ' email address';
    copy.setAttribute('aria-label', copy.title);

    reveal.addEventListener('click', () => {
      const [user, ...domain] = Array.from(fallback.children, part => part.textContent);
      const email = user + '@' + domain.join('.');
      address.textContent = email;
      address.href = 'mailto:' + email;
      reveal.hidden = true;
      address.hidden = false;
      copy.hidden = false;
      address.focus({ preventScroll: true });
    });

    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      copy.classList.remove('copied');
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(address.textContent);
        copy.classList.add('copied');
        status.classList.add('visually-hidden');
        status.textContent = 'Email address copied.';
        reset = setTimeout(() => {
          copy.classList.remove('copied');
          status.textContent = '';
        }, 1800);
      } catch {
        // If clipboard access is blocked, let the visitor copy the selected text.
        window.getSelection().selectAllChildren(address);
        status.classList.remove('visually-hidden');
        status.textContent = 'Copy the selected address manually.';
      }
    });

    fallback.hidden = true;
    row.append(controls);
  }
})();
