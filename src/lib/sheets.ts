import type { LeadRecord } from './leads';

/**
 * Copies each lead into a Google Sheet through a Google Apps Script web app
 * (see docs/google-sheets/). The sheet is for the admissions team to read;
 * Neon stays the system of record.
 *
 * Configured by two Worker secrets:
 *   GOOGLE_SHEETS_WEBHOOK_URL  the Apps Script /exec URL
 *   GOOGLE_SHEETS_SECRET       shared secret, also set in the script
 * With either missing this is a silent no-op.
 */

export type SheetResult = { ok: true } | { ok: false; reason: 'not-configured' | 'failed'; error?: string };

type Env = Record<string, unknown> | undefined;

const read = (env: Env, key: string): string | undefined => {
  const value = env?.[key] ?? (typeof process !== 'undefined' ? process.env?.[key] : undefined);
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
};

export function isSheetConfigured(env: Env): boolean {
  return Boolean((read(env, 'GOOGLE_SHEETS_WEBHOOK_URL') ?? read(env, 'GOOGLE_SHEETS_DEFAULT_URL')) && read(env, 'GOOGLE_SHEETS_SECRET'));
}

/** Human label for the form that produced the lead. */
function formLabel(record: LeadRecord): string {
  if (record.source === 'enroll') return 'Enrolment';
  return record.payload.organization ? 'Corporate inquiry' : 'Contact';
}

const str = (v: unknown): string => (typeof v === 'string' ? v : v == null ? '' : String(v));

export async function appendLeadToSheet(record: LeadRecord, env: Env): Promise<SheetResult> {
  // A dashboard secret overrides the default URL committed in wrangler.jsonc.
  const url = read(env, 'GOOGLE_SHEETS_WEBHOOK_URL') ?? read(env, 'GOOGLE_SHEETS_DEFAULT_URL');
  const secret = read(env, 'GOOGLE_SHEETS_SECRET');
  if (!url || !secret) return { ok: false, reason: 'not-configured' };

  const p = record.payload;
  const body = {
    secret,
    lead: {
      receivedAt: new Date().toISOString(),
      form: formLabel(record),
      name: record.name,
      phone: record.phone,
      email: record.email ?? '',
      city: record.city ?? str(p.city_other),
      course: record.course ?? '',
      mode: record.mode ?? '',
      message: str(p.message),
      education: str(p.education),
      profession: str(p.profession),
      experience: str(p.experience),
      timing: str(p.timing),
      heardFrom: str(p.source),
      organization: str(p.organization),
      participants: str(p.participants),
      address: str(p.address),
      page: record.referer ?? '',
    },
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      redirect: 'follow',
      signal: AbortSignal.timeout(10_000),
    });
    const text = await res.text();
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = JSON.parse(text);
    } catch {
      /* Apps Script returned HTML: usually a wrong URL or access setting. */
    }
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, reason: 'failed', error: data.error ?? `HTTP ${res.status}: ${text.slice(0, 200)}` };
  } catch (error) {
    return { ok: false, reason: 'failed', error: error instanceof Error ? error.message : String(error) };
  }
}
