/** @typedef {{ analytics: boolean; advertisement: boolean; ts?: number }} SiteConsentChoices */

export const CONSENT_STORAGE_KEY = 'herald-consent-v1';

/** Must run before HubSpot tracking / banner scripts load. */
export const DISABLE_HUBSPOT_BANNER_INLINE = 'window.disableHubSpotCookieBanner=true;';

/** HubSpot/GTM-injected cookie UI we replace with {@link ../components/ConsentBanner.astro}. */
export const HUBSPOT_COOKIE_UI_SELECTORS = [
  '#hs_show_banner_button',
  '#hs-hud-cookie-settings',
  '#hs-cookie-settings-link',
  '#hs-banner-parent',
];

/**
 * Client-side consent runtime: persistence, Google Consent Mode, HubSpot bridge.
 * Loaded from {@link ../components/ConsentBanner.astro}.
 */
export function buildSiteConsentRuntimeInline() {
  const selectorsJson = JSON.stringify(HUBSPOT_COOKIE_UI_SELECTORS);
  return `(function(){
  var STORAGE_KEY=${JSON.stringify(CONSENT_STORAGE_KEY)};
  var HUBSPOT_COOKIE_UI_SELECTORS=${selectorsJson};

  function removeHubSpotCookieUi() {
    HUBSPOT_COOKIE_UI_SELECTORS.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        el.remove();
      });
    });
  }

  function watchHubSpotCookieUi() {
    removeHubSpotCookieUi();
    if (!window.MutationObserver || !document.body) return;
    var observer = new MutationObserver(removeHubSpotCookieUi);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function updateGoogleConsent(analytics, advertisement) {
    if (typeof gtag !== 'function') return;
    var state = function(v) { return v ? 'granted' : 'denied'; };
    gtag('consent', 'update', {
      analytics_storage: state(analytics),
      ad_storage: state(advertisement),
      ad_user_data: state(advertisement),
      ad_personalization: state(advertisement),
    });
  }

  function updateHubSpotConsent(analytics, advertisement) {
    window._hsp = window._hsp || [];
    window._hsp.push(['setHubSpotConsent', {
      analytics: !!analytics,
      advertisement: !!advertisement,
      functionality: true,
    }]);
  }

  window.applySiteConsent = function(choices) {
    var analytics = !!choices.analytics;
    var advertisement = !!choices.advertisement;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        analytics: analytics,
        advertisement: advertisement,
        ts: Date.now(),
      }));
    } catch (e) {}
    updateGoogleConsent(analytics, advertisement);
    updateHubSpotConsent(analytics, advertisement);
    document.dispatchEvent(new CustomEvent('herald:consent-update', {
      detail: { analytics: analytics, advertisement: advertisement },
    }));
  };

  window.openSiteConsentBanner = function() {
    var banner = document.getElementById('herald-consent-banner');
    if (!banner) return;
    banner.removeAttribute('inert');
    banner.setAttribute('aria-hidden', 'false');
    banner.dataset.visible = 'true';
    var acceptBtn = banner.querySelector('[data-consent-action="accept"]');
    if (acceptBtn && typeof acceptBtn.focus === 'function') acceptBtn.focus();
  };

  window.closeSiteConsentBanner = function() {
    var banner = document.getElementById('herald-consent-banner');
    if (!banner) return;
    banner.dataset.visible = 'false';
    banner.setAttribute('aria-hidden', 'true');
    banner.setAttribute('inert', '');
  };

  function readStoredConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (typeof parsed.analytics !== 'boolean') return null;
      if (typeof parsed.advertisement !== 'boolean') return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function initConsent() {
    var stored = readStoredConsent();
    if (stored) {
      window.applySiteConsent(stored);
      return;
    }
    window.openSiteConsentBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      watchHubSpotCookieUi();
      initConsent();
    });
  } else {
    watchHubSpotCookieUi();
    initConsent();
  }

  document.addEventListener('click', function(e) {
    var trigger = e.target && e.target.closest ? e.target.closest('[data-open-consent]') : null;
    if (!trigger) return;
    e.preventDefault();
    window.openSiteConsentBanner();
  });
})();`;
}
