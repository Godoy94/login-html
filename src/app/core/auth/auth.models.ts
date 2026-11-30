export interface SessionUser {
  name: string;
  email: string;
}

export interface AuthResult {
  ok: boolean;
  message?: string;
}

/** Credencial fictícia, visível na tela. Não é uma senha real. */
export const DEMO_ACCOUNT = {
  name: 'Conta demonstração',
  email: 'demo@example.com',
  password: 'Demo1234!',
} as const;
