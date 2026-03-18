import { Injectable } from '@angular/core';

import { PasswordRuleResult, PasswordValidationRule } from './password-validation-rule.interface';

@Injectable()
export class PasswordNonDecreasingRule implements PasswordValidationRule {
  validate(password: string): PasswordRuleResult {
    let valid = true;

    for (let i = 0; i < password.length - 1; i++) {
      if (password[i] > password[i + 1]) {
        valid = false;
        break;
      }
    }

    return {
      valid,
      message: 'Os dígitos não devem decrescer da esquerda para a direita',
    };
  }
}
