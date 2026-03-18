import { HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, resource, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

import {
  PasswordRegistrationRequest,
  PasswordValidationApiResponse,
} from '../../core/models/password-registration-request.model';
import { PasswordValidationApiService } from '../../core/services/password-validation-api.service';
import {
  PasswordValidationEngine,
  PasswordValidationResult,
} from '../../domain/password/password-validation.engine';

@Injectable()
export class PasswordRegistrationFacade {
  private readonly engine = inject(PasswordValidationEngine);
  private readonly apiService = inject(PasswordValidationApiService);

  readonly registrationForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, this.createPasswordValidator()],
    }),
  });

  private readonly passwordValue = toSignal(
    this.registrationForm.controls.password.valueChanges.pipe(debounceTime(300)),
    { initialValue: '' },
  );

  readonly passwordValidation = computed<PasswordValidationResult | null>(() => {
    const value = this.passwordValue();
    return value ? this.engine.validate(value) : null;
  });

  private readonly submissionPayload = signal<PasswordRegistrationRequest | undefined>(undefined);

  readonly submissionResource = resource<
    PasswordValidationApiResponse,
    PasswordRegistrationRequest | undefined
  >({
    params: () => this.submissionPayload(),
    loader: ({ params }) => this.loadSubmission(params),
  });

  readonly isLoading = computed(() => this.submissionResource.isLoading());

  readonly isSuccess = computed(
    () => this.submissionResource.status() === 'resolved' && this.submissionPayload() !== undefined,
  );

  readonly submissionError = computed(() =>
    this.resolveErrorMessage(this.submissionResource.error()),
  );

  submit(): void {
    if (this.registrationForm.invalid || this.isLoading()) return;
    this.submissionPayload.set(this.registrationForm.getRawValue());
  }

  private createPasswordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      return this.engine.validate(control.value as string).allValid
        ? null
        : { passwordInvalid: true };
    };
  }

  private loadSubmission(
    request: PasswordRegistrationRequest | undefined,
  ): Promise<PasswordValidationApiResponse> {
    if (!request) return Promise.resolve();
    return firstValueFrom(this.apiService.submit(request));
  }

  private resolveErrorMessage(error: unknown): string | null {
    if (!error) return null;
    const unwrapped = (error as { cause?: unknown }).cause ?? error;
    if (unwrapped instanceof HttpErrorResponse) {
      if (unwrapped.status === 0) {
        return 'Sem conexão com a internet. Verifique sua conexão.';
      }
      return `Erro ${unwrapped.status}: Falha ao enviar resultado. Tente novamente.`;
    }
    return 'Falha ao enviar resultado. Tente novamente.';
  }
}
