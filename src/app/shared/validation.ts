import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const PASSWORD_PATTERN = /^(?=.*[A-Za-zÀ-ÖØ-öø-ÿ])(?=.*\d).+$/;

export const validationMessages = {
  name: {
    required: 'Informe o nome.',
    minlength: 'O nome deve ter pelo menos 2 caracteres.',
    maxlength: 'O nome deve ter no máximo 80 caracteres.',
  },
  email: {
    required: 'Informe o e-mail.',
    email: 'Informe um e-mail válido.',
  },
  password: {
    required: 'Informe a senha.',
    minlength: 'A senha deve ter pelo menos 8 caracteres.',
    maxlength: 'A senha deve ter no máximo 64 caracteres.',
    pattern: 'A senha deve conter letras e números.',
  },
  confirmPassword: {
    required: 'Confirme a senha.',
  },
  mismatch: 'As senhas não coincidem.',
} as const;

export function controlError(
  control: AbstractControl,
  messages: Record<string, string>,
  submitted: boolean,
): string | null {
  if (control.valid || (!submitted && !control.touched)) {
    return null;
  }
  const errors = control.errors;
  if (!errors) {
    return null;
  }
  for (const key of Object.keys(messages)) {
    if (errors[key]) {
      return messages[key] ?? null;
    }
  }
  return null;
}

export const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!password || !confirm) {
    return null;
  }
  return password === confirm ? null : { mismatch: true };
};
