/* Google Analytics 4: regional consent defaults, no automatic notice. */
(() => {
  'use strict';
  const measurementId = 'G-GYT1HV6H2E';
  const preferenceKey = 'academic-site-analytics-v1';
  const disableKey = 'ga-disable-' + measurementId;
  // Do not enable analytics cookies by default in the EEA, UK or Switzerland.
  const consentRegions = [
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE',
    'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT',
    'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
    'AX', 'GF', 'GP', 'MQ', 'YT', 'RE', 'MF'
  ];
  const browserOptOut = window.navigator?.globalPrivacyControl === true;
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
    if (browserOptOut || preference === 'decline' || location.protocol !== 'https:' || location.hostname !== 'shiveshroy.github.io') return;
    window[disableKey] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      region: consentRegions
    });
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    if (preference === 'allow') {
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
    }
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
<p>This website uses Google Analytics to understand visits, page usage, approximate location, and device information. Analytics cookies are used according to regional settings and your choice; limited measurement without analytics cookies may occur where cookies are disabled. You can disable analytics anytime without affecting access to the site. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google processes data</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a>.</p>
<p class="analytics-status" aria-live="polite"></p>
<div class="analytics-actions"><button type="button" data-analytics-choice="decline">Disable analytics</button><button type="button" data-analytics-choice="allow">Allow analytics</button></div>`;
  document.body.appendChild(notice);
  const status = notice.querySelector('.analytics-status');
  if (browserOptOut) notice.querySelector('[data-analytics-choice="allow"]').disabled = true;

  function toggleNotice(show) {
    notice.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
    status.textContent = browserOptOut ? 'Analytics is disabled by your browser privacy preference.' :
      preference === 'allow' ? 'Current choice: allowed.' :
      preference === 'decline' ? 'Current choice: disabled.' : 'Automatic measurement; cookies depend on your region.';
  }

  function applyChoice(value, save) {
    if (browserOptOut) return;
    const wasTracking = started && !window[disableKey];
    preference = value;
    const persisted = save ? savePreference(value) : true;
    if (value === 'decline') {
      stopAnalytics();
      if (wasTracking && persisted) {
        location.reload();
        return;
      }
    } else if (started && persisted && (window[disableKey] || value === null)) {
      // Apply a newly enabled or reset choice with a fresh tag.
      location.reload();
      return;
    } else if (started && value === 'allow') {
      window[disableKey] = false;
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
    } else {
      startAnalytics();
    }
    toggleNotice(false);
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
  if (browserOptOut || preference === 'decline') stopAnalytics();
  else startAnalytics();
  // Never show a consent popup automatically; settings open only on request.
  toggleNotice(false);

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
