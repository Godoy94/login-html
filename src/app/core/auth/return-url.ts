/** Aceita só caminhos internos. Qualquer outra coisa volta ao painel. */
export function safeReturnUrl(value: string | null): string {
  if (
    !value ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    value.includes('\\') ||
    value.includes('://')
  ) {
    return '/dashboard';
  }
  return value;
}
