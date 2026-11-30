import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';

import { PasswordField } from './password-field';

describe('PasswordField', () => {
  let fixture: ComponentFixture<PasswordField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordField],
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordField);
    fixture.componentRef.setInput('control', new FormControl('', { nonNullable: true }));
    fixture.componentRef.setInput('inputId', 'password');
    fixture.componentRef.setInput('label', 'Senha');
    await fixture.whenStable();
  });

  it('alterna entre ocultar e mostrar a senha', async () => {
    const element = fixture.nativeElement as HTMLElement;
    const input = element.querySelector('#password') as HTMLInputElement;
    const toggle = element.querySelector('button') as HTMLButtonElement;

    expect(input.type).toBe('password');
    expect(toggle.getAttribute('aria-label')).toBe('Mostrar senha: Senha');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');

    toggle.click();
    await fixture.whenStable();

    expect(input.type).toBe('text');
    expect(toggle.getAttribute('aria-label')).toBe('Ocultar senha: Senha');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('aria-controls')).toBe('password');
  });
});
