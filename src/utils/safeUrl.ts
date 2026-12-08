/**
 * Validates external URLs to ensure only safe HTTPS links are rendered in anchor hrefs.
 * Blocks javascript:, data:, vbscript:, and unencrypted http: links.
 */
export function getSafeHttpsUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Fall through to safe anchor
  }
  return '#';
}

/**
 * Strips CR/LF control characters and trims length for safe mailto: composition.
 */
export function sanitizeMailField(value: string, maxLength: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

const SAFE_EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Builds a properly encoded mailto: URI targeting a validated email address.
 */
export function buildSafeMailtoUrl(params: {
  recipient: string;
  subject: string;
  body: string;
}): string {
  const cleanRecipient = sanitizeMailField(params.recipient, 160);
  if (!SAFE_EMAIL_PATTERN.test(cleanRecipient)) {
    return '#';
  }
  const cleanSubject = sanitizeMailField(params.subject, 160);
  const cleanBody = params.body.trim().slice(0, 2000);
  return `mailto:${cleanRecipient}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(cleanBody)}`;
}
