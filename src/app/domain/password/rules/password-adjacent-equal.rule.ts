import { Injectable } from '@angular/core';

import { PasswordRuleResult, PasswordValidationRule } from './password-validation-rule.interface';

@Injectable()
export class PasswordAdjacentEqualRule implements PasswordValidationRule {
  validate(password: string): PasswordRuleResult {
    let valid = false;

    for (let i = 0; i < password.length - 1; i++) {
      if (password[i] === password[i + 1]) {
        valid = true;
        break;
      }
    }

    return {
      valid,
      message: 'Deve conter dois dígitos adjacentes iguais',
    };
  }
}
