import { inject, Injectable } from '@angular/core';

import { PASSWORD_VALIDATION_RULES } from './password-rules.token';
import { PasswordRuleResult } from './rules/password-validation-rule.interface';

export interface PasswordValidationResult {
  allValid: boolean;
  ruleResults: PasswordRuleResult[];
}

@Injectable()
export class PasswordValidationEngine {
  private readonly rules = inject(PASSWORD_VALIDATION_RULES);

  validate(password: string): PasswordValidationResult {
    const ruleResults = this.rules.map(rule => rule.validate(password));
    return {
      allValid: ruleResults.every(result => result.valid),
      ruleResults,
    };
  }
}
