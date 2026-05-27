import type { APIRoute } from 'astro';
import {
  CLI_WAITLIST_REDIS_KEY,
  createWaitlistRedis,
  getWaitlistOffset,
  resolveHubspotConfig,
  resolveUpstashCredentials,
  submitCliWaitlistToHubspot,
  validateWorkEmail,
} from '@/lib/cliWaitlist.mjs';

export const prerender = false;

const CONTACT_FIELDS = ['firstname', 'lastname', 'company', 'jobtitle', 'stack'] as const;

async function nextWaitlistNumber() {
  const redis = createWaitlistRedis();
  const counter = await redis.incr(CLI_WAITLIST_REDIS_KEY);
  return counter + getWaitlistOffset();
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
    const hasUpstash = resolveUpstashCredentials() != null;
    console.error('[cli-waitlist] Failed to assign waitlist number:', {
      hasUpstash,
      message: error instanceof Error ? error.message : String(error),
    });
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
