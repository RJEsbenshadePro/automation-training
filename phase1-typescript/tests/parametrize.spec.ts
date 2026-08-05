import { test, expect } from '@playwright/test';

// Port of phase1-python/test_parametrize.py
//
// TypeScript has no @pytest.mark.parametrize. The equivalent is a for...of loop
// that declares one test() per case. Each case still reports as its own test, so
// the runner output matches what pytest produced.

// --- Basic parametrize ---
const squareCases: Array<{ number: number; expected: number }> = [
  { number: 2, expected: 4 },
  { number: 3, expected: 9 },
  { number: 4, expected: 16 },
  { number: 5, expected: 25 },
];

for (const { number, expected } of squareCases) {
  test(`square of ${number} is ${expected}`, () => {
    expect(number ** 2).toBe(expected);
  });
}

// --- Real-world QA example: password validation ---
function isValidPassword(password: string): boolean {
  return password.length >= 8 && /[A-Z]/.test(password);
}

const passwordCases: Array<{ password: string; expected: boolean }> = [
  { password: 'Short1', expected: false }, // too short
  { password: 'alllower', expected: false }, // no uppercase
  { password: 'ValidPass1', expected: true }, // valid
  { password: 'ALLCAPS12', expected: true }, // valid
];

for (const { password, expected } of passwordCases) {
  test(`password validation: ${password} -> ${expected}`, () => {
    expect(isValidPassword(password)).toBe(expected);
  });
}

// --- QA tool list example ---
const tools = ['Playwright', 'Selenium', 'pytest'];

for (const tool of tools) {
  test(`tool name is a non-empty string: ${tool}`, () => {
    expect(typeof tool).toBe('string');
    expect(tool.length).toBeGreaterThan(0);
  });
}
