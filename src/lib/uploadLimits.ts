export const MAX_UPLOAD_FILE_BYTES = 10 * 1024 * 1024;

export const MAX_UPLOAD_FILE_LABEL = "10 MB";

export function uploadFileSizeError(size: number): string | null {
  if (!Number.isFinite(size) || size <= MAX_UPLOAD_FILE_BYTES) return null;
  return `Each file must be ${MAX_UPLOAD_FILE_LABEL} or smaller.`;
}