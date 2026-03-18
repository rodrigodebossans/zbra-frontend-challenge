import { Injectable } from '@angular/core';

import { PasswordRuleResult, PasswordValidationRule } from './password-validation-rule.interface';

@Injectable()
export class PasswordRangeRule implements PasswordValidationRule {
  private readonly MIN = 184759;
  private readonly MAX = 856920;

  validate(password: string): PasswordRuleResult {
    const num = parseInt(password, 10);
    return {
      valid: !isNaN(num) && num >= this.MIN && num <= this.MAX,
      message: `Deve estar entre ${this.MIN} e ${this.MAX}`,
    };
  }
}
