/* Google Analytics 4: optional, consent-first measurement on every page. */
(() => {
  'use strict';
  const measurementId = 'G-GYT1HV6H2E';
  const preferenceKey = 'academic-site-analytics-v1';
  const disableKey = 'ga-disable-' + measurementId;
  let started = false;
  let preference = null;
  let openedFromFooter = false;
  window[disableKey] = true;

  function storedPreference() {
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        const value = window[name].getItem(preferenceKey);
        return value === 'allow' || value === 'decline' ? value : null;
      } catch (_) {
        // Try session storage if persistent storage is unavailable.
      }
    }
    return preference;
  }

  function savePreference(value) {
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        window[name].setItem(preferenceKey, value);
        return true;
      } catch (_) {
        // A visitor can still choose for the current page.
      }
    }
    return false;
  }

  function startAnalytics() {
    if (preference !== 'allow' || location.protocol !== 'https:' || location.hostname !== 'shiveshroy.github.io') return;
    window[disableKey] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('set', 'allow_google_signals', false);
    window.gtag('set', 'allow_ad_personalization_signals', false);
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(tag);
  }

  function stopAnalytics() {
    window[disableKey] = true;
    // Only remove Analytics cookies for this site, not theme or other preferences.
    const names = ['_ga', '_ga_' + measurementId.slice(2)];
    for (const name of names) {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname + '; SameSite=Lax';
    }
  }

  const footer = document.querySelector('.footer-inner');
  if (!footer) return;
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Privacy & analytics';
  settings.setAttribute('aria-controls', 'analytics-notice');
  settings.setAttribute('aria-expanded', 'false');
  footer.prepend(settings);

  const notice = document.createElement('aside');
  notice.id = 'analytics-notice';
  notice.className = 'analytics-notice';
  notice.setAttribute('aria-labelledby', 'analytics-notice-title');
  notice.hidden = true;
  notice.innerHTML = `<p id="analytics-notice-title" class="analytics-notice-title">Optional website analytics</p>
<p>This site uses Google Analytics, with your permission, to understand visits, page usage, approximate location, and device information. It uses cookies for this purpose. You can change your choice anytime via the footer. Declining does not affect access to the site. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a>.</p>
<p class="analytics-status" aria-live="polite"></p>
<div class="analytics-actions"><button type="button" data-analytics-choice="decline">Decline</button><button type="button" data-analytics-choice="allow">Allow analytics</button></div>`;
  document.body.appendChild(notice);
  const status = notice.querySelector('.analytics-status');

  function toggleNotice(show) {
    notice.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
    status.textContent = preference === 'allow' ? 'Current choice: allowed.' :
      preference === 'decline' ? 'Current choice: declined.' : '';
  }

  function applyChoice(value, save) {
    const wasTracking = preference === 'allow' && started;
    preference = value;
    const persisted = save ? savePreference(value) : true;
    if (value === 'allow') {
      // A reload after a previous opt-out resets the tag cleanly.
      if (started && window[disableKey] && persisted) {
        location.reload();
        return;
      }
      startAnalytics();
    } else {
      stopAnalytics();
      if (wasTracking && persisted) {
        location.reload();
        return;
      }
    }
    toggleNotice(value === null);
    if (save && openedFromFooter) settings.focus({ preventScroll: true });
    openedFromFooter = false;
  }

  settings.addEventListener('click', () => {
    const show = notice.hidden;
    openedFromFooter = show;
    toggleNotice(show);
    if (show) notice.querySelector('button').focus({ preventScroll: true });
  });
  notice.addEventListener('click', (event) => {
    const button = event.target.closest('[data-analytics-choice]');
    if (button) applyChoice(button.dataset.analyticsChoice, true);
  });
  notice.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggleNotice(false);
      if (openedFromFooter) settings.focus({ preventScroll: true });
      openedFromFooter = false;
    }
  });

  preference = storedPreference();
  if (preference === 'allow') startAnalytics();
  else if (preference === 'decline') stopAnalytics();
  toggleNotice(preference === null);

  // Respect changes made in other tabs or while this page was cached.
  function syncPreference() {
    const value = storedPreference();
    if (value !== preference) applyChoice(value, false);
  }
  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) syncPreference();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncPreference();
  });
})();
