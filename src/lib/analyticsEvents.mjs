/**
 * Site analytics events pushed to GTM `dataLayer`.
 * Configure GA4 key events in GTM from these custom event names.
 *
 * Scroll depth (25/50/75/90%) is tracked via GTM's Scroll Depth trigger.
 * Disable GA4 enhanced-measurement "Scrolls" in the GA4 Configuration tag.
 *
 * CTA clicks: elements with `data-cta-location` push `cta_click` (Tier 1 + 2).
 * Form submits push `contact_form_submit`. Sales mailto clicks push `sales_email_click`.
 * Docs Pagefind search pushes `docs_search` and `docs_search_result_click`.
 */
export const ANALYTICS_EVENTS = {
  CONTACT_FORM_SUBMIT: 'contact_form_submit',
  SALES_EMAIL_CLICK: 'sales_email_click',
  CTA_CLICK: 'cta_click',
  DOCS_SEARCH: 'docs_search',
  DOCS_SEARCH_RESULT_CLICK: 'docs_search_result_click',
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
  document.addEventListener('click',function(e){
    var link=e.target&&e.target.closest?e.target.closest('a[data-cta-location]'):null;
    if(!link)return;
    var ctaLocation=link.getAttribute('data-cta-location');
    if(!ctaLocation)return;
    var params={
      cta_text:(link.textContent||'').replace(/\\s+/g,' ').trim(),
      cta_location:ctaLocation,
      cta_destination:link.getAttribute('href')||'',
      page_location:window.location.href,
      page_path:window.location.pathname
    };
    var pricingTier=link.getAttribute('data-pricing-tier');
    if(pricingTier)params.pricing_tier=pricingTier;
    window.pushSiteAnalyticsEvent(${JSON.stringify(ANALYTICS_EVENTS.CTA_CLICK)},params);
  },true);
})();`;
}
