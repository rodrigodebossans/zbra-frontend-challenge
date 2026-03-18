import { Injectable } from '@angular/core';

import { PasswordRuleResult, PasswordValidationRule } from './password-validation-rule.interface';

@Injectable()
export class PasswordSixDigitsRule implements PasswordValidationRule {
  validate(password: string): PasswordRuleResult {
    return {
      valid: /^\d{6}$/.test(password),
      message: 'Deve ter exatamente 6 dígitos numéricos',
    };
  }
}
