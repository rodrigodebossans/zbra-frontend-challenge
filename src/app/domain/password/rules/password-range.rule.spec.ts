import { PasswordRangeRule } from './password-range.rule';

describe('PasswordRangeRule', () => {
  let rule: PasswordRangeRule;

  beforeEach(() => {
    rule = new PasswordRangeRule();
  });

  it('should be valid at the lower bound (184759)', () => {
    expect(rule.validate('184759').valid).toBe(true);
  });

  it('should be valid at the upper bound (856920)', () => {
    expect(rule.validate('856920').valid).toBe(true);
  });

  it('should be valid for a value in the middle of the range', () => {
    expect(rule.validate('500000').valid).toBe(true);
  });

  it('should be invalid for one below the lower bound (184758)', () => {
    expect(rule.validate('184758').valid).toBe(false);
  });

  it('should be invalid for one above the upper bound (856921)', () => {
    expect(rule.validate('856921').valid).toBe(false);
  });

  it('should be invalid for a non-numeric string', () => {
    expect(rule.validate('abcdef').valid).toBe(false);
  });

  it('should be invalid for empty string', () => {
    expect(rule.validate('').valid).toBe(false);
  });

  it('should return a message containing both bounds', () => {
    const result = rule.validate('000000');
    expect(result.message).toContain('184759');
    expect(result.message).toContain('856920');
  });
});
