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
 * Format a numeric amount in Ethiopian Birr cleanly across the storefront.
 */
export function formatBirr(amount) {
  const num = Number.parseFloat(amount);
  const safe = Number.isFinite(num) ? num : 0;
  return `${safe.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Birr`;
}

/**
 * Broadcast an event so header cart counters refresh immediately on cart mutations.
 */
export function notifyCartUpdated() {
  window.dispatchEvent(new CustomEvent('cartUpdated'));
}
