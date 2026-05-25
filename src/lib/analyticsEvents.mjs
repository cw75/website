/**
 * Site analytics events pushed to GTM `dataLayer`.
 * Configure GA4 key events in GTM from these custom event names.
 */
export const ANALYTICS_EVENTS = {
  CONTACT_FORM_SUBMIT: 'contact_form_submit',
  SALES_EMAIL_CLICK: 'sales_email_click',
};

/**
 * Inline script: bootstrap `pushSiteAnalyticsEvent` and delegated sales-email clicks.
 * @param {string} salesEmail
 */
export function buildAnalyticsListenersInline(salesEmail) {
  const email = salesEmail.trim().toLowerCase();

  return `(function(){
  window.dataLayer=window.dataLayer||[];
  window.pushSiteAnalyticsEvent=window.pushSiteAnalyticsEvent||function(eventName,params){
    window.dataLayer.push(Object.assign({event:eventName},params||{}));
  };
  document.addEventListener('click',function(e){
    var link=e.target&&e.target.closest?e.target.closest('a[href^="mailto:"]'):null;
    if(!link)return;
    var href=(link.getAttribute('href')||'').replace(/^mailto:/i,'').split(/[?#]/)[0].trim().toLowerCase();
    if(href!==${JSON.stringify(email)})return;
    window.pushSiteAnalyticsEvent(${JSON.stringify(ANALYTICS_EVENTS.SALES_EMAIL_CLICK)},{
      link_text:(link.textContent||'').trim(),
      link_href:link.getAttribute('href')||'',
      page_location:window.location.href,
      page_path:window.location.pathname
    });
  },true);
})();`;
}
