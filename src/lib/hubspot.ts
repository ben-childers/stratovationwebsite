/**
 * Posts a form to the HubSpot Forms API (v3, no authentication needed for
 * public forms). Used by the contact form, the email signup and the readiness
 * test. Field names must match the properties on the HubSpot form.
 *
 * Docs: https://developers.hubspot.com/docs/api/marketing/forms
 */

export interface HubSpotField {
  name: string;
  value: string;
  objectTypeId?: string;
}

export interface HubSpotSubmitOptions {
  portalId: string;
  formGuid: string;
  fields: Record<string, string | number | boolean | undefined | null>;
  pageName?: string;
  pageUri?: string;
  consentText?: string;
}

export type HubSpotResult =
  | { ok: true; message: string }
  | { ok: false; reason: 'not-configured' | 'network' | 'rejected'; message: string };

function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export async function submitToHubSpot(opts: HubSpotSubmitOptions): Promise<HubSpotResult> {
  const { portalId, formGuid } = opts;
  if (!portalId || !formGuid) {
    return {
      ok: false,
      reason: 'not-configured',
      message: 'This form is not connected to HubSpot yet.',
    };
  }

  const fields: HubSpotField[] = Object.entries(opts.fields)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([name, value]) => ({ name, value: String(value), objectTypeId: '0-1' }));

  const body: Record<string, unknown> = {
    fields,
    context: {
      pageUri: opts.pageUri ?? (typeof location !== 'undefined' ? location.href : undefined),
      pageName: opts.pageName ?? (typeof document !== 'undefined' ? document.title : undefined),
      hutk: readCookie('hubspotutk'),
    },
  };

  if (opts.consentText) {
    body.legalConsentOptions = {
      consent: {
        consentToProcess: true,
        text: opts.consentText,
      },
    };
  }

  try {
    const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      return { ok: true, message: 'Thanks, we have it. One of us will be in touch.' };
    }
    let detail = '';
    try {
      const data = await res.json();
      detail = data?.message ?? '';
    } catch {
      /* ignore */
    }
    return {
      ok: false,
      reason: 'rejected',
      message: detail || 'HubSpot did not accept the submission. Please try again or email us.',
    };
  } catch {
    return {
      ok: false,
      reason: 'network',
      message: 'We could not reach HubSpot. Please check your connection or email us instead.',
    };
  }
}

/** Minimal client-side validation shared by the forms. */
export function validateField(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): boolean {
  const field = input.closest('.field');
  const valid = input.checkValidity();
  input.setAttribute('aria-invalid', String(!valid));
  field?.classList.toggle('is-invalid', !valid);
  return valid;
}
