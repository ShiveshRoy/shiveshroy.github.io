// Keep the obfuscated addresses readable without JavaScript and in print.
(() => {
  const copyTemplate = document.getElementById('contact-copy-controls');

  function addCopyControl(container, address, label, kind = '') {
    const controls = copyTemplate.content.cloneNode(true);
    const copy = controls.querySelector('.contact-copy');
    const status = controls.querySelector('.contact-status');
    let reset;

    copy.title = 'Copy ' + (kind ? kind + ' ' : '') + label.toLowerCase();
    copy.setAttribute('aria-label', copy.title);
    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      copy.classList.remove('copied');
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(address.innerText.trim());
        copy.classList.add('copied');
        status.classList.add('visually-hidden');
        status.textContent = label + ' copied.';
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

    container.append(controls);
    return copy;
  }

  const postal = document.querySelector('.postal-content');
  if (postal) addCopyControl(postal, postal.querySelector('address'), 'Postal address');

  const template = document.getElementById('email-controls');
  for (const row of document.querySelectorAll('[data-email-kind]')) {
    const kind = row.dataset.emailKind;
    const fallback = row.querySelector('.email-fallback');
    const controls = template.content.cloneNode(true);
    const reveal = controls.querySelector('.email-reveal');
    const address = controls.querySelector('.email-address');
    const copy = addCopyControl(controls, address, 'Email address', kind);
    copy.hidden = true;
    reveal.setAttribute('aria-label', 'Show ' + kind + ' email');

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

    fallback.hidden = true;
    row.append(controls);
  }
})();
