export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const isPhone = (value) => value.replace(/\D/g, '').length >= 7;

export function isUrl(value) {
  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    return url.hostname.includes('.');
  } catch {
    return false;
  }
}

export const RESUME_TYPES = ['.pdf', '.doc', '.docx'];
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

/** Returns an error message, or an empty string when the file is fine. */
export function checkResume(file) {
  const allowed = RESUME_TYPES.some((type) => file.name.toLowerCase().endsWith(type));
  if (!allowed) return 'Choose a PDF or Word file.';
  if (file.size > RESUME_MAX_BYTES) return 'This file is over 5 MB. Export a smaller PDF and try again.';
  return '';
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Moves focus to the first field with an error inside a form. */
export function focusFirstError(form) {
  requestAnimationFrame(() => form?.querySelector('[aria-invalid="true"]')?.focus());
}
