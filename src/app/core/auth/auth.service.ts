import { inject, Injectable, signal } from '@angular/core';

import { AuthResult, DEMO_ACCOUNT, SessionUser } from './auth.models';
import { SESSION_KEY, SESSION_STORAGE } from './session-storage';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storage = inject(SESSION_STORAGE);
  /**
   * Contas desta aba. A senha existe só aqui, em memória, e some quando a página é recarregada.
   * O valor gravado no sessionStorage é apenas nome e e-mail.
   */
  private readonly accounts = new Map<string, { name: string; password: string }>();
  readonly user = signal<SessionUser | null>(null);

  constructor() {
    this.accounts.set(DEMO_ACCOUNT.email, {
      name: DEMO_ACCOUNT.name,
      password: DEMO_ACCOUNT.password,
    });
    this.user.set(this.readSession());
  }

  isAuthenticated(): boolean {
    return this.user() !== null;
  }

  login(email: string, password: string): AuthResult {
    const key = normalizeEmail(email);
    const account = this.accounts.get(key);
    if (!account || account.password !== password) {
      return { ok: false, message: 'E-mail ou senha incorretos.' };
    }
    this.startSession({ name: account.name, email: key });
    return { ok: true };
  }

  signup(name: string, email: string, password: string): AuthResult {
    const key = normalizeEmail(email);
    if (this.accounts.has(key)) {
      return { ok: false, message: 'Já existe uma conta com este e-mail.' };
    }
    this.accounts.set(key, { name: name.trim(), password });
    return this.login(key, password);
  }

  logout(): void {
    this.user.set(null);
    this.writeSession(null);
  }

  private startSession(session: SessionUser): void {
    this.user.set(session);
    this.writeSession(session);
  }

  private readSession(): SessionUser | null {
    try {
      const raw = this.storage.getItem(SESSION_KEY);
      if (!raw) {
        return null;
      }
      const parsed: unknown = JSON.parse(raw);
      if (!isSessionUser(parsed)) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  private writeSession(session: SessionUser | null): void {
    try {
      if (!session) {
        this.storage.removeItem(SESSION_KEY);
        return;
      }
      this.storage.setItem(
        SESSION_KEY,
        JSON.stringify({ name: session.name, email: session.email }),
      );
    } catch {
      // A sessão segue só na memória desta página.
    }
  }
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isSessionUser(value: unknown): value is SessionUser {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const record = value as Record<string, unknown>;
  if ('password' in record) {
    return false;
  }
  return typeof record['name'] === 'string' && typeof record['email'] === 'string';
}
