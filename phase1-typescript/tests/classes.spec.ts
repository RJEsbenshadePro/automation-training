import { test, expect } from '@playwright/test';

// Port of phase1-python/test_classes.py

type Role = 'admin' | 'viewer' | 'editor';

// This class represents a user account.
class UserAccount {
  readonly username: string;
  readonly role: Role;
  active: boolean;

  constructor(username: string, role: Role, active = true) {
    this.username = username;
    this.role = role;
    this.active = active;
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }

  deactivate(): void {
    this.active = false;
  }

  display(): string {
    const status = this.active ? 'Active' : 'Inactive';
    return `${this.username} | ${this.role} | ${status}`;
  }
}

// --- Tests ---
test('user creation', () => {
  const user = new UserAccount('rj_admin', 'admin');
  expect(user.username).toBe('rj_admin');
  expect(user.active).toBe(true); // default value
});

test('admin check', () => {
  const admin = new UserAccount('rj_admin', 'admin');
  const viewer = new UserAccount('john_doe', 'viewer');
  expect(admin.isAdmin()).toBe(true);
  expect(viewer.isAdmin()).toBe(false);
});

test('deactivate user', () => {
  const user = new UserAccount('jane doe', 'viewer');
  expect(user.active).toBe(true);
  user.deactivate();
  expect(user.active).toBe(false);
});

test('display output', () => {
  const user = new UserAccount('rj_admin', 'admin');
  expect(user.display()).toBe('rj_admin | admin | Active');
});
