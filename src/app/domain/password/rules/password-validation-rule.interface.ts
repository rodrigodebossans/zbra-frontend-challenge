export interface PasswordRuleResult {
  valid: boolean;
  message: string;
}

export interface PasswordValidationRule {
  validate(password: string): PasswordRuleResult;
}
