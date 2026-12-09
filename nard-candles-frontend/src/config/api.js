export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '');

/**
 * Build an absolute backend API endpoint URL.
 */
export function apiUrl(path = '') {
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${API_BASE_URL}/${cleanPath}`;
}

/**
 * Safely parse a fetch Response as JSON, giving a clean error if non-JSON HTML is returned.
 */
export async function parseJsonResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      response.ok
        ? 'Unexpected response format from server.'
        : `Request failed (status ${response.status}). Please try again.`
    );
  }
}

/**
 * Resolve backend-hosted image or media paths to a full URL.
 */
export function resolveMediaUrl(path, fallback = '') {
  if (!path || typeof path !== 'string') {
    return fallback;
  }

  const trimmed = path.trim();
  if (!trimmed) {
    return fallback;
  }

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  const clean = trimmed.replace(/^\/+/, '');

  if (
    clean.startsWith('storage/') ||
    clean.startsWith('images/') ||
    clean.startsWith('assets/')
  ) {
    return `${API_BASE_URL}/${clean}`;
  }

  return `${API_BASE_URL}/storage/${clean}`;
}

/**
 * Normalize legacy USD-scale values (< 100) into whole Ethiopian Birr by adding two zeros
 * and dropping fractional cents (e.g., 14.56 -> 1400, 15.99 -> 1500).
 */
export function normalizeBirrPrice(amount) {
  const num = Number.parseFloat(amount);
  if (!Number.isFinite(num) || num <= 0) return 0;
  if (num < 100) {
    return Math.floor(num) * 100;
  }
  return Math.round(num);
}

/**
 * Format a numeric amount in Ethiopian Birr cleanly across the storefront.
 */
export function formatBirr(amount) {
  const safe = normalizeBirrPrice(amount);
  return `${safe.toLocaleString('en-US', {
    maximumFractionDigits: 0,
  })} Birr`;
}

/**
 * Broadcast an event so header cart counters refresh immediately on cart mutations.
 */
export function notifyCartUpdated() {
  window.dispatchEvent(new CustomEvent('cartUpdated'));
}

const CANDLE_NOTES_MAP = {
  'lavender bliss': 'lavender · white tea · beeswax',
  'vanilla dream': 'warm vanilla · oat milk · amber',
  'citrus sunrise': 'bergamot · sweet orange · neroli',
  'ocean breeze': 'sea salt · driftwood · white sage',
  'rose garden': 'damask rose · peony · musk',
  'rose elegance': 'damask rose · warm cedar · honey',
  'spiced apple': 'baked apple · clove · cinnamon',
  'eucalyptus mint': 'eucalyptus · crushed mint · pine',
  'pumpkin spice': 'nutmeg · brown sugar · woodsmoke',
  'tropical paradise': 'neroli · ylang-ylang · coconut',
  'sandalwood serenity': 'sandalwood · resin · smoked oak',
  'cedarwood hearth': 'cedarwood · vetiver · charred oak',
  'cedarwood calm': 'atlas cedar · moss · frankincense',
  'jasmine whisper': 'night jasmine · tuberose · linen',
  'minty fresh': 'spearmint · green tea · bergamot',
  'amber spice': 'ambergris · cardamom · patchouli',
  'sweet pea': 'sweet blossom · pear · soft cotton',
};

/**
 * Return curated three-note botanical scent descriptions matching luxury candle cards.
 */
export function getCandleNotes(name = '') {
  const key = String(name).trim().toLowerCase();
  return CANDLE_NOTES_MAP[key] || 'beeswax · botanical oils · warm wood';
}
