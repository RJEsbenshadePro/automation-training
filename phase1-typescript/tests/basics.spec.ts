import { test, expect } from '@playwright/test';

// Port of phase1-python/test_basics.py

function addNumber(a: number, b: number): number {
  return a + b;
}

test('addition', () => {
  expect(addNumber(2, 3)).toBe(5);
});

test('addition with a negative number', () => {
  expect(addNumber(-1, 1)).toBe(0);
});
