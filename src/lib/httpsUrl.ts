export const HTTPS_URL_MESSAGE = "Enter a valid https:// link.";

export function isHttpsUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function httpsUrlError(
  value: string,
  options: { required?: boolean; requiredMessage?: string } = {}
) {
  const trimmed = value.trim();
  if (!trimmed) {
    return options.required
      ? (options.requiredMessage ?? HTTPS_URL_MESSAGE)
      : null;
  }
  return isHttpsUrl(trimmed) ? null : HTTPS_URL_MESSAGE;
}