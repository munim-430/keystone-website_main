export type LeadPayload = {
  kind: 'visa_score' | 'contact' | 'event' | 'brochure_event';
  name?: string;
  phone?: string;
  email?: string;
  lead_type?: 'student' | 'manpower' | 'visa_score' | 'general' | 'partnership';
  source?: string;
  source_path?: string;
  country_interest?: string;
  language?: string;
  consent?: boolean;
  inquiry_type?: string;
  preferred_destination?: string;
  message?: string;
  study_gap?: string;
  english_status?: string;
  budget_band?: string;
  score?: number;
  score_band?: string;
  event_name?: string;
  session_id?: string;
  event_id?: string;
  fbp?: string | null;
  fbc?: string | null;
  event_source_url?: string;
  metadata?: Record<string, unknown>;
  _company?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const SUPABASE_PROJECT_URL = import.meta.env.VITE_SUPABASE_URL || '';

// Public browsers submit to the same-origin Vercel function. The Supabase service key stays server-side.
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '/api/lead';

export const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

export const COMPANY_PROFILE_URL =
  import.meta.env.VITE_COMPANY_PROFILE_URL || '/about#company-profile';

export function getLeadSessionId() {
  const key = 'keystone_lead_session';
  try {
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    const created = crypto.randomUUID();
    sessionStorage.setItem(key, created);
    return created;
  } catch {
    return `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
    utm_term: params.get('utm_term'),
    fbclid: params.get('fbclid'),
    referrer: document.referrer || null,
  };
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${name}=`;
  for (const part of document.cookie.split(';')) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) return decodeURIComponent(trimmed.slice(prefix.length));
  }
  return null;
}

export function getMetaCookies(): { fbp: string | null; fbc: string | null } {
  if (typeof window === 'undefined') return { fbp: null, fbc: null };
  const fbp = readCookie('_fbp');
  let fbc = readCookie('_fbc');
  const fbclid = new URLSearchParams(window.location.search).get('fbclid');
  if (!fbc && fbclid) {
    fbc = `fb.1.${Date.now()}.${fbclid}`;
    const maxAge = 90 * 24 * 60 * 60;
    document.cookie = `_fbc=${encodeURIComponent(fbc)}; max-age=${maxAge}; path=/; SameSite=Lax`;
  }
  return { fbp, fbc };
}

function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `evt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export async function captureLead(payload: LeadPayload) {
  const { fbp, fbc } = getMetaCookies();
  const eventId = payload.event_id || newEventId();
  const eventSourceUrl =
    payload.event_source_url || (typeof window !== 'undefined' ? window.location.href : undefined);

  const enriched: LeadPayload = {
    ...payload,
    source: payload.source || 'website',
    source_path: payload.source_path || window.location.pathname,
    session_id: payload.session_id || getLeadSessionId(),
    event_id: eventId,
    fbp,
    fbc,
    event_source_url: eventSourceUrl,
    metadata: {
      ...getAttribution(),
      ...(payload.metadata || {}),
    },
  };

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    if (payload.kind === 'visa_score' && Number(payload.score) >= 60) {
      window.fbq(
        'track',
        'Lead',
        { content_name: payload.country_interest || 'visa_score', value: 1500, currency: 'BDT' },
        { eventID: eventId },
      );
    } else if (payload.kind === 'contact') {
      window.fbq(
        'track',
        'Lead',
        { content_name: payload.preferred_destination || 'contact', value: 500, currency: 'BDT' },
        { eventID: eventId },
      );
    }
  }

  try {
    const response = await fetch(LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enriched),
    });

    if (!response.ok) return { ok: false as const, status: response.status };
    const data = await response.json().catch(() => ({}));
    return { ok: true as const, data };
  } catch {
    return { ok: false as const, status: 0 };
  }
}

export function trackLeadEvent(eventName: string, metadata: Record<string, unknown> = {}) {
  return captureLead({
    kind: 'event',
    event_name: eventName,
    metadata,
  });
}
