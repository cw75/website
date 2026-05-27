/**
 * Google Consent Mode: `dataLayer` + `gtag`, regional defaults, and HubSpot
 * `_hsp` → `gtag('consent','update',…)` bridge. Must run **before** GTM loads.
 *
 * EU/EEA/UK visitors default to denied until {@link ./siteConsent.mjs} applies
 * a stored choice. The `_hsp` listener keeps HubSpot-driven updates in sync when
 * `setHubSpotConsent` runs.
 */
export const GOOGLE_CONSENT_MODE_HEAD_INLINE = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag("consent","default",{ad_storage:"denied",analytics_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500,region:["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB"]});
gtag("consent","default",{ad_storage:"granted",analytics_storage:"granted",ad_user_data:"granted",ad_personalization:"granted"});
window._hsp=window._hsp||[];
window._hsp.push(["addPrivacyConsentListener",function(consent){var cat=consent&&consent.categories;var analytics=!!(cat&&cat.analytics);var ads=!!(cat&&cat.advertisement);gtag("consent","update",{analytics_storage:analytics?"granted":"denied",ad_storage:ads?"granted":"denied",ad_user_data:ads?"granted":"denied",ad_personalization:ads?"granted":"denied"});}]);`;
