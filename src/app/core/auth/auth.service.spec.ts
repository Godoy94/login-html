import { TestBed } from '@angular/core/testing';

import { DEMO_ACCOUNT } from './auth.models';
import { AuthService } from './auth.service';
import { SESSION_KEY, SESSION_STORAGE } from './session-storage';
import { MemoryStorage } from '../../testing/memory-storage';

describe('AuthService', () => {
  let storage: MemoryStorage;

  beforeEach(() => {
    storage = new MemoryStorage();
    TestBed.configureTestingModule({
      providers: [{ provide: SESSION_STORAGE, useValue: storage }],
    });
  });

  function service(): AuthService {
    return TestBed.inject(AuthService);
  }

  it('entra com a conta de demonstração e não grava a senha', () => {
    const auth = service();
    const result = auth.login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password);

    expect(result).toEqual({ ok: true });
    expect(auth.user()).toEqual({ name: DEMO_ACCOUNT.name, email: DEMO_ACCOUNT.email });

    const raw = storage.getItem(SESSION_KEY);
    expect(raw).toBeTruthy();
    expect(raw).not.toContain(DEMO_ACCOUNT.password);
    expect(JSON.parse(raw!)).toEqual({ name: DEMO_ACCOUNT.name, email: DEMO_ACCOUNT.email });
  });

  it('recusa senha errada e e-mail desconhecido', () => {
    const auth = service();
    expect(auth.login(DEMO_ACCOUNT.email, 'senha-errada').message).toBe(
      'E-mail ou senha incorretos.',
    );
    expect(auth.login('outra@example.com', DEMO_ACCOUNT.password).ok).toBe(false);
    expect(auth.isAuthenticated()).toBe(false);
    expect(storage.getItem(SESSION_KEY)).toBeNull();
  });

  it('cadastra na memória da aba e entra em seguida', () => {
    const auth = service();
    const result = auth.signup('Ana Souza', ' Ana@Example.com ', 'Senha1234');

    expect(result.ok).toBe(true);
    expect(auth.user()).toEqual({ name: 'Ana Souza', email: 'ana@example.com' });
    expect(storage.getItem(SESSION_KEY)).not.toContain('Senha1234');
  });

  it('recusa e-mail já cadastrado', () => {
    const auth = service();
    const result = auth.signup('Outra pessoa', DEMO_ACCOUNT.email, 'Senha1234');
    expect(result).toEqual({ ok: false, message: 'Já existe uma conta com este e-mail.' });
    expect(auth.isAuthenticated()).toBe(false);
  });

  it('encerra a sessão', () => {
    const auth = service();
    auth.login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password);
    auth.logout();
    expect(auth.user()).toBeNull();
    expect(storage.getItem(SESSION_KEY)).toBeNull();
  });

  it('restaura nome e e-mail sem senha', () => {
    storage.setItem(SESSION_KEY, JSON.stringify({ name: 'Ana', email: 'ana@example.com' }));
    const auth = service();
    expect(auth.isAuthenticated()).toBe(true);
    expect(auth.user()).toEqual({ name: 'Ana', email: 'ana@example.com' });
  });

  it('ignora sessão que traz uma senha', () => {
    storage.setItem(
      SESSION_KEY,
      JSON.stringify({ name: 'Ana', email: 'ana@example.com', password: 'segredo' }),
    );
    expect(service().user()).toBeNull();
  });
});
