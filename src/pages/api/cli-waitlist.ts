import type { APIRoute } from 'astro';
import { Redis } from '@upstash/redis';
import {
  CLI_WAITLIST_REDIS_KEY,
  resolveHubspotConfig,
  submitCliWaitlistToHubspot,
  validateWorkEmail,
} from '@/lib/cliWaitlist.mjs';

export const prerender = false;

const CONTACT_FIELDS = ['firstname', 'lastname', 'company', 'jobtitle', 'stack'] as const;

function parseOffset() {
  const raw = import.meta.env.CLI_WAITLIST_OFFSET;
  if (raw == null || raw === '') return 0;
  const n = Number.parseInt(String(raw), 10);
  return Number.isFinite(n) ? n : 0;
}

async function nextWaitlistNumber() {
  const url = import.meta.env.UPSTASH_REDIS_REST_URL;
  const token = import.meta.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    throw new Error('Waitlist storage is not configured.');
  }

  const redis = Redis.fromEnv();
  const counter = await redis.incr(CLI_WAITLIST_REDIS_KEY);
  return counter + parseOffset();
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const emailResult = validateWorkEmail(typeof body.email === 'string' ? body.email : '');
  if (!emailResult.ok) {
    return new Response(JSON.stringify({ error: emailResult.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let waitlistNumber: number;
  try {
    waitlistNumber = await nextWaitlistNumber();
  } catch (error) {
    console.error('[cli-waitlist] Failed to assign waitlist number:', error);
    return new Response(JSON.stringify({ error: 'Unable to assign a waitlist number. Please try again.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const hubspotConfig = resolveHubspotConfig({
    hubspotPortalId: typeof body.hubspotPortalId === 'string' ? body.hubspotPortalId : undefined,
    hubspotFormId: typeof body.hubspotFormId === 'string' ? body.hubspotFormId : undefined,
    formsApiRegion:
      body.formsApiRegion === 'us' || body.formsApiRegion === 'eu' || body.formsApiRegion === ''
        ? body.formsApiRegion
        : undefined,
    hubspotSubmissionUrlOverride:
      typeof body.hubspotSubmissionUrlOverride === 'string'
        ? body.hubspotSubmissionUrlOverride
        : undefined,
  });

  const fields: Record<string, string> = {
    email: emailResult.email,
  };

  for (const key of CONTACT_FIELDS) {
    const value = body[key];
    if (typeof value === 'string' && value.trim()) {
      fields[key] = value.trim();
    }
  }

  try {
    await submitCliWaitlistToHubspot({
      fields,
      ...hubspotConfig,
      pageUri: typeof body.pageUri === 'string' ? body.pageUri : undefined,
      pageName: typeof body.pageName === 'string' ? body.pageName : undefined,
    });
  } catch (error) {
    console.error('[cli-waitlist] HubSpot submission failed:', error);
    return new Response(JSON.stringify({ error: 'Unable to save your request. Please try again.' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ waitlistNumber }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
