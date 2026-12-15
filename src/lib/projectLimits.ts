export const MAX_PROJECT_NAME_LENGTH = 150;

export const MAX_PROJECT_NAME_MESSAGE = `Project name must be ${MAX_PROJECT_NAME_LENGTH} characters or fewer.`;

export function projectNameError(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Project name is required.";
  if (trimmed.length > MAX_PROJECT_NAME_LENGTH) return MAX_PROJECT_NAME_MESSAGE;
  return null;
}

export const MAX_PROJECT_CODE_LENGTH = 20;

export const MAX_PROJECT_CODE_MESSAGE = `Project code must be ${MAX_PROJECT_CODE_LENGTH} characters or fewer.`;

export function projectCodeError(code: string): string | null {
  const trimmed = code.trim();
  if (!trimmed) return null;
  if (trimmed.length > MAX_PROJECT_CODE_LENGTH) return MAX_PROJECT_CODE_MESSAGE;
  return null;
}