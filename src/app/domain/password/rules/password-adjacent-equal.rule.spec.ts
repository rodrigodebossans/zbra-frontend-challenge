import { PasswordAdjacentEqualRule } from './password-adjacent-equal.rule';

describe('PasswordAdjacentEqualRule', () => {
  let rule: PasswordAdjacentEqualRule;

  beforeEach(() => {
    rule = new PasswordAdjacentEqualRule();
  });

  it('should be valid for "122346" (has the pair "22")', () => {
    expect(rule.validate('122346').valid).toBe(true);
  });

  it('should be valid for "222222" (all digits equal and adjacent)', () => {
    expect(rule.validate('222222').valid).toBe(true);
  });

  it('should be valid for "112233" (multiple adjacent pairs)', () => {
    expect(rule.validate('112233').valid).toBe(true);
  });

  it('should be valid with an adjacent pair at the end', () => {
    expect(rule.validate('123455').valid).toBe(true);
  });

  it('should be valid with an adjacent pair at the start', () => {
    expect(rule.validate('112345').valid).toBe(true);
  });

  it('should be invalid for "135789" (no adjacent equal digits)', () => {
    expect(rule.validate('135789').valid).toBe(false);
  });

  it('should be invalid for "123456" (no adjacent equal digits)', () => {
    expect(rule.validate('123456').valid).toBe(false);
  });

  it('should be invalid for empty string', () => {
    expect(rule.validate('').valid).toBe(false);
  });

  it('should return a descriptive message', () => {
    expect(rule.validate('123456').message).toBeTruthy();
  });
});
