import { test, expect } from '@playwright/test';
import {
  POST_SCHEMA,
  COMMENT_SCHEMA,
  USER_SCHEMA,
  SchemaValidationError,
  validateSchema,
} from '../schemas';

// Port of phase4-api/test_schema.py

// --- Schema tests ---

test('single post matches schema', async ({ request }) => {
  const response = await request.get('/posts/1');
  expect(response.status()).toBe(200);
  // validateSchema() throws if the payload doesn't match
  validateSchema(await response.json(), POST_SCHEMA);
});

test('all posts match schema', async ({ request }) => {
  const response = await request.get('/posts');
  expect(response.status()).toBe(200);
  const posts = await response.json();
  for (const post of posts) {
    validateSchema(post, POST_SCHEMA);
  }
});

test('comment matches schema', async ({ request }) => {
  const response = await request.get('/comments/1');
  expect(response.status()).toBe(200);
  validateSchema(await response.json(), COMMENT_SCHEMA);
});

test('user matches schema', async ({ request }) => {
  const response = await request.get('/users/1');
  expect(response.status()).toBe(200);
  validateSchema(await response.json(), USER_SCHEMA);
});

// --- Parametrized API tests ---

for (const postId of [1, 2, 3, 4, 5]) {
  test(`post ${postId} matches schema`, async ({ request }) => {
    const response = await request.get(`/posts/${postId}`);
    expect(response.status()).toBe(200);
    validateSchema(await response.json(), POST_SCHEMA);
  });
}

const userPostCounts: Array<{ userId: number; expectedPostCount: number }> = [
  { userId: 1, expectedPostCount: 10 },
  { userId: 2, expectedPostCount: 10 },
  { userId: 3, expectedPostCount: 10 },
];

for (const { userId, expectedPostCount } of userPostCounts) {
  test(`user ${userId} has ${expectedPostCount} posts`, async ({ request }) => {
    const response = await request.get('/posts', { params: { userId } });
    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(posts).toHaveLength(expectedPostCount);
    for (const post of posts) {
      validateSchema(post, POST_SCHEMA);
    }
  });
}

// --- Deliberate schema failure example ---

test('schema catches missing field', () => {
  // Demonstrates schema validation catching a bad response structure.
  const fakeResponse = {
    id: 1,
    title: 'Missing userId and body fields',
    // userId and body are missing - should fail validation
  };
  expect(() => validateSchema(fakeResponse, POST_SCHEMA)).toThrow(
    SchemaValidationError
  );
});
