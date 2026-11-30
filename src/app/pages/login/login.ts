import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { DEMO_ACCOUNT } from '../../core/auth/auth.models';
import { AuthService } from '../../core/auth/auth.service';
import { safeReturnUrl } from '../../core/auth/return-url';
import { PasswordField } from '../../shared/password-field/password-field';
import { controlError, validationMessages } from '../../shared/validation';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, PasswordField],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8), Validators.maxLength(64)],
    }),
  });

  protected readonly demoEmail = DEMO_ACCOUNT.email;
  protected readonly demoPassword = DEMO_ACCOUNT.password;
  protected readonly authError = signal<string | null>(null);
  private readonly submitted = signal(false);

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.authError.set(null);
    });
  }

  protected emailError(): string | null {
    return controlError(this.form.controls.email, validationMessages.email, this.submitted());
  }

  protected passwordError(): string | null {
    return controlError(this.form.controls.password, validationMessages.password, this.submitted());
  }

  protected passwordDescribedBy(): string {
    return this.passwordError() ? 'password-hint password-error' : 'password-hint';
  }

  protected fillDemo(): void {
    this.form.setValue({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password });
    this.form.markAsPristine();
  }

  protected submit(): void {
    this.submitted.set(true);
    this.authError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    const { email, password } = this.form.getRawValue();
    const result = this.auth.login(email, password);
    if (!result.ok) {
      this.authError.set(result.message ?? 'Não foi possível entrar.');
      return;
    }

    const returnUrl = safeReturnUrl(this.route.snapshot.queryParamMap.get('returnUrl'));
    void this.router.navigateByUrl(returnUrl);
  }

  private focusFirstInvalid(): void {
    const id = this.form.controls.email.invalid ? 'email' : 'password';
    document.getElementById(id)?.focus();
  }
}
