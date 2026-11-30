import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { PasswordField } from '../../shared/password-field/password-field';
import {
  controlError,
  PASSWORD_PATTERN,
  passwordsMatch,
  validationMessages,
} from '../../shared/validation';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink, PasswordField],
  templateUrl: './signup.html',
})
export class Signup {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly form = new FormGroup(
    {
      name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(80)],
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(64),
          Validators.pattern(PASSWORD_PATTERN),
        ],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    },
    { validators: passwordsMatch },
  );

  protected readonly authError = signal<string | null>(null);
  private readonly submitted = signal(false);

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.authError.set(null);
    });
  }

  protected nameError(): string | null {
    return controlError(this.form.controls.name, validationMessages.name, this.submitted());
  }

  protected emailError(): string | null {
    return controlError(this.form.controls.email, validationMessages.email, this.submitted());
  }

  protected passwordError(): string | null {
    return controlError(this.form.controls.password, validationMessages.password, this.submitted());
  }

  protected confirmError(): string | null {
    const own = controlError(
      this.form.controls.confirmPassword,
      validationMessages.confirmPassword,
      this.submitted(),
    );
    if (own) {
      return own;
    }
    const confirm = this.form.controls.confirmPassword;
    const showMismatch = this.form.hasError('mismatch') && (this.submitted() || confirm.touched);
    return showMismatch ? validationMessages.mismatch : null;
  }

  protected passwordDescribedBy(): string {
    return this.passwordError() ? 'password-hint password-error' : 'password-hint';
  }

  protected confirmDescribedBy(): string | null {
    return this.confirmError() ? 'confirm-error' : null;
  }

  protected submit(): void {
    this.submitted.set(true);
    this.authError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    const { name, email, password } = this.form.getRawValue();
    const result = this.auth.signup(name, email, password);
    if (!result.ok) {
      this.authError.set(result.message ?? 'Não foi possível criar a conta.');
      return;
    }
    void this.router.navigateByUrl('/dashboard');
  }

  private focusFirstInvalid(): void {
    const fields = [
      { invalid: this.form.controls.name.invalid, id: 'name' },
      { invalid: this.form.controls.email.invalid, id: 'email' },
      { invalid: this.form.controls.password.invalid, id: 'password' },
      {
        invalid: this.form.controls.confirmPassword.invalid || this.form.hasError('mismatch'),
        id: 'confirm-password',
      },
    ];
    const target = fields.find((field) => field.invalid);
    if (target) {
      document.getElementById(target.id)?.focus();
    }
  }
}
