import { HUBSPOT_PORTAL_ID, HUBSPOT_FORM_ID } from '@/lib/hubspotTracking.mjs';

export const CLI_WAITLIST_REDIS_KEY = 'cli-waitlist';

export const BLOCKED_EMAIL_DOMAINS = [
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.uk',
  'yahoo.fr',
  'yahoo.de',
  'hotmail.com',
  'hotmail.co.uk',
  'hotmail.fr',
  'outlook.com',
  'live.com',
  'msn.com',
  'aol.com',
  'icloud.com',
  'me.com',
  'mac.com',
  'protonmail.com',
  'proton.me',
  'mail.com',
  'yandex.com',
  'yandex.ru',
  'inbox.com',
  'zoho.com',
];

const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

export function validateWorkEmail(raw) {
  const email = (raw || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'Email is required.' };
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Invalid email address.' };
  const domain = email.split('@')[1];
  if (BLOCKED_EMAIL_DOMAINS.includes(domain)) {
    return { ok: false, error: 'Work email required.' };
  }
  return { ok: true, email };
}

export function resolveHubspotConfig(overrides = {}) {
  const envPortal = import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID;
  const envForm = import.meta.env.PUBLIC_HUBSPOT_FORM_ID;
  const envRegion = import.meta.env.PUBLIC_HUBSPOT_FORMS_API_REGION;

  const hubspotPortalId = overrides.hubspotPortalId ?? envPortal ?? HUBSPOT_PORTAL_ID;
  const hubspotFormId = overrides.hubspotFormId ?? envForm ?? HUBSPOT_FORM_ID;
  const formsApiRegion =
    overrides.formsApiRegion !== undefined && overrides.formsApiRegion !== ''
      ? overrides.formsApiRegion
      : (envRegion ?? 'us');
  const hubspotSubmissionUrlOverride = overrides.hubspotSubmissionUrlOverride;

  return {
    hubspotPortalId,
    hubspotFormId,
    formsApiRegion,
    hubspotSubmissionUrlOverride,
  };
}

export function hubspotSubmitUrl({ hubspotPortalId, hubspotFormId, formsApiRegion, hubspotSubmissionUrlOverride }) {
  if (hubspotSubmissionUrlOverride) return hubspotSubmissionUrlOverride;
  const base =
    formsApiRegion === 'eu' ? 'https://api-eu1.hsforms.com' : 'https://api.hsforms.com';
  return `${base}/submissions/v3/integration/submit/${hubspotPortalId}/${hubspotFormId}`;
}

export async function submitCliWaitlistToHubspot({
  fields,
  hubspotPortalId,
  hubspotFormId,
  formsApiRegion,
  hubspotSubmissionUrlOverride,
  pageUri,
  pageName,
}) {
  if (!hubspotSubmissionUrlOverride && !(hubspotPortalId && hubspotFormId)) {
    return;
  }

  const url = hubspotSubmitUrl({
    hubspotPortalId,
    hubspotFormId,
    formsApiRegion,
    hubspotSubmissionUrlOverride,
  });

  const CONTACT_OBJECT_TYPE = '0-1';
  const hubspotFields = Object.entries(fields)
    .filter(([, value]) => value !== '' && value != null)
    .map(([name, value]) => ({
      objectTypeId: CONTACT_OBJECT_TYPE,
      name,
      value: String(value),
    }));

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: hubspotFields,
      context: {
        pageUri: pageUri ?? '',
        pageName: pageName ?? '',
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`HubSpot error ${res.status}`);
  }
}
