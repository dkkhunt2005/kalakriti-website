/**
 * KalaKriti Security & Input Sanitization Utilities
 * Protects against Cross-Site Scripting (XSS), control-character injection, and payload tampering.
 */

const DANGEROUS_SCHEME_REGEX = /\b(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi;

function stripControlChars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 32 ? code !== 127 : code === 9 || code === 10 || code === 13) {
      out += input[i];
    }
  }
  return out;
}

/**
 * Escapes unsafe HTML characters to prevent XSS attacks.
 */
export function sanitizeText(input: string): string {
  if (!input || typeof input !== "string") return "";
  return stripControlChars(input.normalize("NFC"))
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
}

/**
 * Sanitizes plain text input by stripping HTML tags, control bytes, and executable URI schemes.
 */
export function cleanInput(input: string, maxLength = 1000): string {
  if (!input || typeof input !== "string") return "";
  const cleaned = stripControlChars(input.normalize("NFC"))
    .replace(/<[^>]*>?/gm, "")
    .replace(DANGEROUS_SCHEME_REGEX, "")
    .trim();
  return cleaned.slice(0, maxLength);
}

/**
 * Validates standard international and Indian phone numbers (10 to 15 digits).
 */
export function validatePhone(phone: string): boolean {
  if (!phone) return false;
  const cleanPhone = phone.replace(/\D/g, "");
  return /^[0-9]{10,15}$/.test(cleanPhone);
}

/**
 * Validates email addresses against standard RFC-compliant pattern.
 */
export function validateEmail(email: string): boolean {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}
