/**
 * HubSpot portal / hub id (tracking embed uses the same numeric id).
 * Single-site default; CMS props or PUBLIC_HUBSPOT_* env can override in ContactForm.
 */
export const HUBSPOT_PORTAL_ID = '243729089';

/**
 * HubSpot **marketing** form GUID (created in Form Builder / embed `data-form-id`).
 * Do not use a **collected** non-HubSpot form id — the Forms API integration endpoint
 * returns 404 for those (`POST …/integration/submit/{portal}/{guid}`).
 */
export const HUBSPOT_FORM_ID = '96f5e2ba-a795-4a85-896b-c15e3fd134e9';

/**
 * HubSpot global tracking (`hs-script-loader`). Matches legacy Webflow embed
 * (NA2 host + account script id).
 */
export const HUBSPOT_TRACKING_SCRIPT_SRC = `https://js-na2.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`;
