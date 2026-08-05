import { test, expect } from '@playwright/test';

// Port of phase1-python/test_json_data.py
//
// The Python version did open("test_data.json") at import time, which only works
// when pytest is launched from inside the phase folder. The TS import below is
// resolved relative to this file, so the suite runs from any directory - and the
// compiler knows the data's shape.
import testData from '../test-data.json';

// --- Test that all active users have a username ---
test('active users have usernames', () => {
  const activeUsers = testData.users.filter((u) => u.active);
  expect(activeUsers.length).toBeGreaterThan(0);
  for (const user of activeUsers) {
    expect(user.username.length).toBeGreaterThan(0);
  }
});

// --- Test user roles are valid ---
const validRoles = ['admin', 'viewer', 'editor'];

for (const user of testData.users) {
  test(`user has a valid role: ${user.username}`, () => {
    expect(validRoles).toContain(user.role);
  });
}

// --- Test passwords using data from JSON ---
for (const password of testData.valid_passwords) {
  test(`valid password passes: ${password}`, () => {
    expect(password.length).toBeGreaterThanOrEqual(8);
    expect(/[A-Z]/.test(password)).toBe(true);
  });
}

for (const password of testData.invalid_passwords) {
  test(`invalid password fails: ${password}`, () => {
    const isValid = password.length >= 8 && /[A-Z]/.test(password);
    expect(isValid).toBe(false);
  });
}
