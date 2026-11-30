import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { DEMO_ACCOUNT } from '../../core/auth/auth.models';
import { SESSION_STORAGE } from '../../core/auth/session-storage';
import { buttonByText, setValue } from '../../testing/form-dom';
import { MemoryStorage } from '../../testing/memory-storage';

describe('Signup', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: SESSION_STORAGE, useClass: MemoryStorage }],
    });
  });

  async function open(): Promise<RouterTestingHarness> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/cadastro');
    return harness;
  }

  it('mostra a validação do formulário vazio', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    buttonByText(element, 'Cadastrar').click();
    await harness.fixture.whenStable();

    expect(element.textContent).toContain('Informe o nome.');
    expect(element.textContent).toContain('Informe o e-mail.');
    expect(element.textContent).toContain('Informe a senha.');
    expect(element.textContent).toContain('Confirme a senha.');
  });

  it('exige letras e números na senha e a confirmação igual', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    setValue(element.querySelector('#name') as HTMLInputElement, 'Ana');
    setValue(element.querySelector('#email') as HTMLInputElement, 'ana@example.com');
    setValue(element.querySelector('#password') as HTMLInputElement, 'abcdefgh');
    await harness.fixture.whenStable();
    expect(element.textContent).toContain('A senha deve conter letras e números.');

    setValue(element.querySelector('#password') as HTMLInputElement, 'Senha1234');
    setValue(element.querySelector('#confirm-password') as HTMLInputElement, 'Senha1235');
    await harness.fixture.whenStable();
    expect(element.textContent).toContain('As senhas não coincidem.');
  });

  it('avisa quando o e-mail já existe', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    setValue(element.querySelector('#name') as HTMLInputElement, 'Ana');
    setValue(element.querySelector('#email') as HTMLInputElement, DEMO_ACCOUNT.email);
    setValue(element.querySelector('#password') as HTMLInputElement, 'Senha1234');
    setValue(element.querySelector('#confirm-password') as HTMLInputElement, 'Senha1234');
    buttonByText(element, 'Cadastrar').click();
    await harness.fixture.whenStable();

    expect(element.textContent).toContain('Já existe uma conta com este e-mail.');
    expect(TestBed.inject(Router).url).toBe('/cadastro');
  });

  it('cria a conta e abre o painel', async () => {
    const harness = await open();
    const element = harness.routeNativeElement!;
    setValue(element.querySelector('#name') as HTMLInputElement, 'Ana Souza');
    setValue(element.querySelector('#email') as HTMLInputElement, 'ana@example.com');
    setValue(element.querySelector('#password') as HTMLInputElement, 'Senha1234');
    setValue(element.querySelector('#confirm-password') as HTMLInputElement, 'Senha1234');
    buttonByText(element, 'Cadastrar').click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(harness.routeNativeElement?.textContent).toContain('Olá, Ana Souza');
  });
});
