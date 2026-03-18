import { InjectionToken } from '@angular/core';

import { PasswordValidationRule } from './rules/password-validation-rule.interface';

export const PASSWORD_VALIDATION_RULES = new InjectionToken<PasswordValidationRule[]>(
  'PASSWORD_VALIDATION_RULES',
);
