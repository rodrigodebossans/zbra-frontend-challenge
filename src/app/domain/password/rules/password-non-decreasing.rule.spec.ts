import { PasswordNonDecreasingRule } from './password-non-decreasing.rule';

describe('PasswordNonDecreasingRule', () => {
  let rule: PasswordNonDecreasingRule;

  beforeEach(() => {
    rule = new PasswordNonDecreasingRule();
  });

  it('should be valid for ascending sequence "123456"', () => {
    expect(rule.validate('123456').valid).toBe(true);
  });

  it('should be valid for all equal digits "111111"', () => {
    expect(rule.validate('111111').valid).toBe(true);
  });

  it('should be valid for "122346" (non-decreasing)', () => {
    expect(rule.validate('122346').valid).toBe(true);
  });

  it('should be valid for "222222"', () => {
    expect(rule.validate('222222').valid).toBe(true);
  });

  it('should be invalid for descending sequence "654321"', () => {
    expect(rule.validate('654321').valid).toBe(false);
  });

  it('should be invalid when last digit decreases "123450"', () => {
    expect(rule.validate('123450').valid).toBe(false);
  });

  it('should be invalid for "236775" (decreases in the "75" segment)', () => {
    expect(rule.validate('236775').valid).toBe(false);
  });

  it('should be valid for empty string (no pairs to compare)', () => {
    expect(rule.validate('').valid).toBe(true);
  });

  it('should return a descriptive message', () => {
    expect(rule.validate('654321').message).toBeTruthy();
  });
});
