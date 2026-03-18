import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { PasswordRegistrationFacade } from '../../../application/password-registration/password-registration.facade';
import { PASSWORD_VALIDATION_RULES } from '../../../domain/password/password-rules.token';
import { PasswordValidationEngine } from '../../../domain/password/password-validation.engine';
import { PasswordAdjacentEqualRule } from '../../../domain/password/rules/password-adjacent-equal.rule';
import { PasswordNonDecreasingRule } from '../../../domain/password/rules/password-non-decreasing.rule';
import { PasswordRangeRule } from '../../../domain/password/rules/password-range.rule';
import { PasswordSixDigitsRule } from '../../../domain/password/rules/password-six-digits.rule';
import { PasswordChecklistComponent } from '../password-checklist/password-checklist.component';

@Component({
  selector: 'app-password-registration-form',
  imports: [ReactiveFormsModule, PasswordChecklistComponent],
  templateUrl: './password-registration-form.component.html',
  styleUrl: './password-registration-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordSixDigitsRule, multi: true },
    { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordRangeRule, multi: true },
    { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordAdjacentEqualRule, multi: true },
    { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordNonDecreasingRule, multi: true },
    PasswordValidationEngine,
    PasswordRegistrationFacade,
  ],
})
export class PasswordRegistrationFormComponent {
  protected readonly facade = inject(PasswordRegistrationFacade);

  protected filterPasswordInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '');
    if (input.value !== digits) {
      this.facade.registrationForm.controls.password.setValue(digits);
    }
  }
}
