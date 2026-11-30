import { FormControl, FormGroup, Validators } from '@angular/forms';

import { controlError, passwordsMatch, validationMessages } from './validation';

describe('validação', () => {
  it('traduz os erros dos campos para pt-BR', () => {
    const email = new FormControl('', { validators: [Validators.required, Validators.email] });
    email.markAsTouched();
    expect(controlError(email, validationMessages.email, false)).toBe('Informe o e-mail.');

    email.setValue('sem-arroba');
    expect(controlError(email, validationMessages.email, false)).toBe('Informe um e-mail válido.');

    const password = new FormControl('abc', {
      validators: [Validators.required, Validators.minLength(8)],
    });
    password.markAsTouched();
    expect(controlError(password, validationMessages.password, false)).toBe(
      'A senha deve ter pelo menos 8 caracteres.',
    );
  });

  it('esconde o erro enquanto o campo não foi tocado', () => {
    const email = new FormControl('', { validators: [Validators.required] });
    expect(controlError(email, validationMessages.email, false)).toBeNull();
    expect(controlError(email, validationMessages.email, true)).toBe('Informe o e-mail.');
  });

  it('acusa senhas diferentes', () => {
    const form = new FormGroup(
      {
        password: new FormControl('Senha1234'),
        confirmPassword: new FormControl('Senha1235'),
      },
      { validators: passwordsMatch },
    );
    expect(form.hasError('mismatch')).toBe(true);
    expect(validationMessages.mismatch).toBe('As senhas não coincidem.');
  });
});
