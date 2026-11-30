import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';
import { SESSION_STORAGE } from './core/auth/session-storage';
import { MemoryStorage } from './testing/memory-storage';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), { provide: SESSION_STORAGE, useClass: MemoryStorage }],
    }).compileComponents();
  });

  it('cria a aplicação', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra os atalhos de entrada e cadastro', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Entrar');
    expect(text).toContain('Criar conta');
    expect(text).toContain('Gustavo Godoy');
  });
});
