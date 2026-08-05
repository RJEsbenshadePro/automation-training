import { test as base, expect } from '@playwright/test';

// Port of phase1-python/test_fixtures.py
//
// pytest's @pytest.fixture becomes Playwright's test.extend(). The shape of the
// fixtures is declared up front as a type, so a test that asks for a fixture
// that doesn't exist is a compile error rather than a runtime one.

type SampleUser = {
  name: string;
  role: string;
  experienceYears: number;
};

type Fixtures = {
  sampleUser: SampleUser;
  testTools: string[];
};

const test = base.extend<Fixtures>({
  sampleUser: async ({}, use) => {
    const user: SampleUser = {
      name: 'RJ',
      role: 'QA Engineer',
      experienceYears: 7,
    };
    await use(user);
  },

  testTools: async ({}, use) => {
    await use(['Playwright', 'Selenium', 'pytest', 'AccelQ']);
  },
});

test('user has name', async ({ sampleUser }) => {
  expect(sampleUser.name).toBe('RJ');
});

test('user is experienced', async ({ sampleUser }) => {
  expect(sampleUser.experienceYears).toBeGreaterThanOrEqual(5);
});

test('Playwright is in tools', async ({ testTools }) => {
  expect(testTools).toContain('Playwright');
});

test('tool count', async ({ testTools }) => {
  expect(testTools).toHaveLength(4);
});
