import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PASSWORD_VALIDATION_RULES } from './password-rules.token';
import { PasswordValidationEngine } from './password-validation.engine';
import { PasswordAdjacentEqualRule } from './rules/password-adjacent-equal.rule';
import { PasswordNonDecreasingRule } from './rules/password-non-decreasing.rule';
import { PasswordRangeRule } from './rules/password-range.rule';
import { PasswordSixDigitsRule } from './rules/password-six-digits.rule';

describe('PasswordValidationEngine', () => {
  let engine: PasswordValidationEngine;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordSixDigitsRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordRangeRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordAdjacentEqualRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordNonDecreasingRule, multi: true },
        PasswordValidationEngine,
      ],
    });
    engine = TestBed.inject(PasswordValidationEngine);
  });

  it('should return allValid=true for "222222"', () => {
    const result = engine.validate('222222');
    expect(result.allValid).toBe(true);
    expect(result.ruleResults).toHaveLength(4);
    expect(result.ruleResults.every(r => r.valid)).toBe(true);
  });

  it('should return allValid=false for "135789" (no adjacent equal digits)', () => {
    const result = engine.validate('135789');
    expect(result.allValid).toBe(false);
  });

  it('should return allValid=false for "236775" (sequence decreases)', () => {
    const result = engine.validate('236775');
    expect(result.allValid).toBe(false);
  });

  it('should return allValid=false for "abc123" (not 6 digits)', () => {
    const result = engine.validate('abc123');
    expect(result.allValid).toBe(false);
  });

  it('should return allValid=false for "111111" (out of range 184759-856920)', () => {
    const result = engine.validate('111111');
    expect(result.allValid).toBe(false);
  });

  it('should return 4 rule results', () => {
    const result = engine.validate('222222');
    expect(result.ruleResults).toHaveLength(4);
  });

  it('should return a message for each rule', () => {
    const result = engine.validate('123456');
    result.ruleResults.forEach(r => {
      expect(r.message).toBeTruthy();
    });
  });
});
