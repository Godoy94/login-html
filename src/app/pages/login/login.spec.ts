import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { DEMO_ACCOUNT } from '../../core/auth/auth.models';
import { SESSION_STORAGE } from '../../core/auth/session-storage';
import { buttonByText, setValue } from '../../testing/form-dom';
import { MemoryStorage } from '../../testing/memory-storage';

describe('Login', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: SESSION_STORAGE, useClass: MemoryStorage }],
    });
  });

  async function open(url = '/login'): Promise<RouterTestingHarness> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return harness;
  }

  it('mostra as mensagens ao enviar o formulário vazio', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    buttonByText(element, 'Entrar').click();
    await harness.fixture.whenStable();

    expect(element.textContent).toContain('Informe o e-mail.');
    expect(element.textContent).toContain('Informe a senha.');
    expect(element.querySelector('#email')?.getAttribute('aria-invalid')).toBe('true');
  });

  it('pede um e-mail válido', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    setValue(element.querySelector('#email') as HTMLInputElement, 'sem-arroba');
    await harness.fixture.whenStable();
    expect(element.textContent).toContain('Informe um e-mail válido.');
  });

  it('mostra e oculta a senha', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    const input = element.querySelector('#password') as HTMLInputElement;
    const toggle = element.querySelector('[aria-controls="password"]') as HTMLButtonElement;

    expect(input.type).toBe('password');
    toggle.click();
    await harness.fixture.whenStable();
    expect(input.type).toBe('text');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
  });

  it('entra com a conta de demonstração e abre o painel', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    buttonByText(element, 'Preencher conta de demonstração').click();
    await harness.fixture.whenStable();
    buttonByText(element, 'Entrar').click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(harness.routeNativeElement?.textContent).toContain(`Olá, ${DEMO_ACCOUNT.name}`);
  });

  it('avisa quando a senha não confere', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    setValue(element.querySelector('#email') as HTMLInputElement, DEMO_ACCOUNT.email);
    setValue(element.querySelector('#password') as HTMLInputElement, 'Senha1234');
    await harness.fixture.whenStable();
    buttonByText(element, 'Entrar').click();
    await harness.fixture.whenStable();

    expect(element.textContent).toContain('E-mail ou senha incorretos.');
    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
