import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { DEMO_ACCOUNT } from './auth.models';
import { AuthService } from './auth.service';
import { SESSION_STORAGE } from './session-storage';
import { MemoryStorage } from '../../testing/memory-storage';

describe('guarda de rota', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: SESSION_STORAGE, useClass: MemoryStorage }],
    });
  });

  it('envia /dashboard para a entrada quando não há sessão', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/login?returnUrl=%2Fdashboard');
    expect(harness.routeNativeElement?.textContent).toContain('Entrar');
  });

  it('abre /dashboard quando a sessão existe', async () => {
    TestBed.inject(AuthService).login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect(harness.routeNativeElement?.textContent).toContain('Painel');
  });

  it('tira quem já entrou da tela de login', async () => {
    TestBed.inject(AuthService).login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/login');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });
});
