import { brand } from '@/config/brand';

/** Absolute canonical URL on the production domain, regardless of request host. */
export function canonicalUrl(url: URL): string {
  const site = new URL(`https://${brand.domain}`);
  return new URL(`${url.pathname}${url.search}`, site).href;
}
