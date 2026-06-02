const CLEARITY_EMAIL_DOMAIN = '@clearity.co.kr';
const SQL_INJECTION_CHARS = /['";\\\-]|(\b(OR|AND|SELECT|INSERT|UPDATE|DELETE|DROP|UNION)\b)/i;

export function validateEmailLocalPart(local: string): boolean {
  if (local.length < 25) return false;
  return /^[a-zA-Z0-9]+$/.test(local);
}

export function normalizeClearityEmail(input: string): string {
  const trimmed = input.trim();
  if (trimmed.includes('@')) return trimmed.toLowerCase();
  return `${trimmed}${CLEARITY_EMAIL_DOMAIN}`.toLowerCase();
}

export function validateClearityEmail(email: string): boolean {
  const normalized = email.toLowerCase();
  if (!normalized.endsWith(CLEARITY_EMAIL_DOMAIN)) return false;
  const local = normalized.slice(0, -CLEARITY_EMAIL_DOMAIN.length);
  return validateEmailLocalPart(local);
}

export function validateLoginId(id: string): boolean {
  if (id.length === 0 || id.length > 20) return false;
  return /^[a-z][a-z0-9_]*$/.test(id);
}

export function validatePassword(password: string): boolean {
  if (password.length === 0 || password.length > 25) return false;
  if (SQL_INJECTION_CHARS.test(password)) return false;
  return /^[\x21-\x7E]+$/.test(password);
}

export function validateNickname(nickname: string): boolean {
  if (nickname.length === 0 || nickname.length > 15) return false;
  return /^[a-zA-Z0-9가-힣]+$/.test(nickname);
}

export function passwordsMatch(a: string, b: string): boolean {
  return a === b && a.length > 0;
}
