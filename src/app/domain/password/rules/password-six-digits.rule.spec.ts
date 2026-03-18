import { PasswordSixDigitsRule } from './password-six-digits.rule';

describe('PasswordSixDigitsRule', () => {
  let rule: PasswordSixDigitsRule;

  beforeEach(() => {
    rule = new PasswordSixDigitsRule();
  });

  it('should be valid for exactly 6 digits', () => {
    expect(rule.validate('184759').valid).toBe(true);
  });

  it('should be valid for 6 zeros', () => {
    expect(rule.validate('000000').valid).toBe(true);
  });

  it('should be invalid for 5 digits', () => {
    expect(rule.validate('18475').valid).toBe(false);
  });

  it('should be invalid for 7 digits', () => {
    expect(rule.validate('1847590').valid).toBe(false);
  });

  it('should be invalid for letters', () => {
    expect(rule.validate('abc123').valid).toBe(false);
  });

  it('should be invalid for empty string', () => {
    expect(rule.validate('').valid).toBe(false);
  });

  it('should be invalid for digits with whitespace', () => {
    expect(rule.validate('123 45').valid).toBe(false);
  });

  it('should return a descriptive message', () => {
    expect(rule.validate('123').message).toBeTruthy();
  });
});
