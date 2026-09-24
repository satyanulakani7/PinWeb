import { z } from 'zod';

/**
 * Supported Pinterest domains for URL validation.
 * Only these domains are accepted — prevents SSRF via arbitrary URLs.
 */
const PINTEREST_DOMAINS = [
  'pinterest.com',
  'www.pinterest.com',
  'pin.it',
  'pinterest.co.uk',
  'www.pinterest.co.uk',
  'pinterest.ca',
  'www.pinterest.ca',
  'pinterest.com.au',
  'www.pinterest.com.au',
  'pinterest.fr',
  'www.pinterest.fr',
  'pinterest.de',
  'www.pinterest.de',
  'pinterest.es',
  'www.pinterest.es',
  'pinterest.it',
  'www.pinterest.it',
  'pinterest.pt',
  'www.pinterest.pt',
  'pinterest.jp',
  'www.pinterest.jp',
  'pinterest.co.kr',
  'www.pinterest.co.kr',
  'pinterest.com.mx',
  'www.pinterest.com.mx',
  'pinterest.ph',
  'www.pinterest.ph',
  'pinterest.ru',
  'www.pinterest.ru',
  'pinterest.se',
  'www.pinterest.se',
  'pinterest.at',
  'www.pinterest.at',
  'pinterest.ch',
  'www.pinterest.ch',
  'pinterest.cl',
  'www.pinterest.cl',
  'pinterest.dk',
  'www.pinterest.dk',
  'pinterest.ie',
  'www.pinterest.ie',
  'pinterest.nz',
  'www.pinterest.nz',
  'pinterest.co.in',
  'www.pinterest.co.in',
];

/** Pinterest Pin URL pattern — matches /pin/DIGITS/ */
const PIN_URL_PATTERN = /\/pin\/(\d+)/;

/** Short URL pattern for pin.it */
const SHORT_URL_PATTERN = /^https?:\/\/pin\.it\/[a-zA-Z0-9]+/;

/**
 * Validates that a URL belongs to a supported Pinterest domain.
 * Returns false for any non-Pinterest domain (SSRF protection).
 */
export function isPinterestDomain(url: string): boolean {
  try {
    const parsed = new URL(url);
    return PINTEREST_DOMAINS.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Extracts the Pin ID from a Pinterest URL.
 * Returns null if the URL format is not recognized.
 */
export function extractPinId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const match = parsed.pathname.match(PIN_URL_PATTERN);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

/**
 * Checks if the URL is a Pinterest short link (pin.it).
 */
export function isShortUrl(url: string): boolean {
  return SHORT_URL_PATTERN.test(url);
}

/**
 * Normalizes a Pinterest URL to a canonical form.
 * Strips query parameters and fragments for consistency.
 */
export function normalizePinterestUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // Keep only protocol + host + pathname
    return `${parsed.protocol}//${parsed.host}${parsed.pathname.replace(/\/+$/, '')}/`;
  } catch {
    return url;
  }
}

/**
 * Zod schema for the resolve request body.
 */
export const resolveRequestSchema = z.object({
  url: z
    .string()
    .min(1, 'URL is required')
    .url('Please enter a valid URL')
    .refine(
      (url) => isPinterestDomain(url),
      'This URL doesn\'t appear to be from Pinterest.'
    ),
});

export type ResolveRequestInput = z.infer<typeof resolveRequestSchema>;
