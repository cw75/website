import { Redis } from '@upstash/redis';
import { HUBSPOT_PORTAL_ID, HUBSPOT_FORM_ID } from '@/lib/hubspotTracking.mjs';

export const CLI_WAITLIST_REDIS_KEY = 'cli-waitlist';

const UPSTASH_URL_KEYS = ['UPSTASH_REDIS_REST_URL', 'KV_REST_API_URL'];
const UPSTASH_TOKEN_KEYS = ['UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_TOKEN'];

function readEnv(name) {
  return process.env[name] ?? import.meta.env[name];
}

/** @returns {{ url: string, token: string } | null} */
export function resolveUpstashCredentials() {
  for (let i = 0; i < UPSTASH_URL_KEYS.length; i += 1) {
    const url = readEnv(UPSTASH_URL_KEYS[i]);
    const token = readEnv(UPSTASH_TOKEN_KEYS[i]);
    if (url && token) return { url, token };
  }

  // Vercel Storage can prefix vars with the resource name, e.g.
  // UPSTASH_KV_CLI_WAITLIST_KV_REST_API_URL
  for (const [key, value] of Object.entries(process.env)) {
    if (!value) continue;
    if (key.endsWith('_UPSTASH_REDIS_REST_URL')) {
      const prefix = key.slice(0, -'_UPSTASH_REDIS_REST_URL'.length);
      const token = process.env[`${prefix}_UPSTASH_REDIS_REST_TOKEN`];
      if (token) return { url: value, token };
    }
    if (key.endsWith('_KV_REST_API_URL')) {
      const prefix = key.slice(0, -'_KV_REST_API_URL'.length);
      const token = process.env[`${prefix}_KV_REST_API_TOKEN`];
      if (token) return { url: value, token };
    }
  }

  return null;
}

export function createWaitlistRedis() {
  const credentials = resolveUpstashCredentials();
  if (!credentials) {
    throw new Error('Waitlist storage is not configured.');
  }
  return new Redis(credentials);
}

export function getWaitlistOffset() {
  const raw = readEnv('CLI_WAITLIST_OFFSET');
  if (raw == null || raw === '') return 0;
  const n = Number.parseInt(String(raw), 10);
  return Number.isFinite(n) ? n : 0;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

export function validateWorkEmail(raw) {
  const email = (raw || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'Email is required.' };
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Invalid email address.' };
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
