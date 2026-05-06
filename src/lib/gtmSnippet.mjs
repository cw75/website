/**
 * Web container ID — always exposed in page source / `gtm.js` URL (not a credential).
 * Change here if you create a new GTM container.
 */
export const GTM_CONTAINER_ID = 'GTM-TX44QHS2';

/**
 * Google Tag Manager: official inline loader for <head>.
 * @param {string} [containerId=GTM_CONTAINER_ID]
 */
export function buildGtmHeadInlineScript(containerId = GTM_CONTAINER_ID) {
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(containerId)});`;
}
