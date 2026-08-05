import { test, expect } from '@playwright/test';

// Port of phase4-api/test_api_basics.py
//
// Python used `requests`. Here the built-in `request` fixture (an
// APIRequestContext) plays that role - baseURL comes from playwright.config.ts.

test('get all posts', async ({ request }) => {
  const response = await request.get('/posts');

  // Status code assertion
  expect(response.status()).toBe(200);

  // Parse JSON response
  const posts = await response.json();

  // Content assertions
  expect(Array.isArray(posts)).toBe(true);
  expect(posts).toHaveLength(100);
});

test('get single post', async ({ request }) => {
  const response = await request.get('/posts/1');

  expect(response.status()).toBe(200);

  const post = await response.json();

  // Verify the structure of a post object
  expect(post).toHaveProperty('id');
  expect(post).toHaveProperty('title');
  expect(post).toHaveProperty('body');
  expect(post).toHaveProperty('userId');

  // Verify the correct post was returned
  expect(post.id).toBe(1);
});

test('create post', async ({ request }) => {
  const newPost = {
    title: "RJ's Test Post",
    body: 'This post was created by automated API testing',
    userId: 1,
  };

  const response = await request.post('/posts', { data: newPost });

  // 201 Created is the correct status for a successful POST
  expect(response.status()).toBe(201);

  const createdPost = await response.json();

  // Verify the response echoes back what we sent
  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);
  expect(createdPost).toHaveProperty('id');
});

test('update post', async ({ request }) => {
  const updatedData = {
    id: 1,
    title: 'Updated Title',
    body: 'Updated body content',
    userId: 1,
  };

  const response = await request.put('/posts/1', { data: updatedData });

  expect(response.status()).toBe(200);

  const updatedPost = await response.json();
  expect(updatedPost.title).toBe('Updated Title');
});

test('delete post', async ({ request }) => {
  const response = await request.delete('/posts/1');

  // 200 OK is what JSONPlaceholder returns for DELETE
  expect(response.status()).toBe(200);
});

test('get nonexistent post', async ({ request }) => {
  const response = await request.get('/posts/99999');

  // This is a negative test - we expect a 404
  expect(response.status()).toBe(404);
});

test('response headers', async ({ request }) => {
  const response = await request.get('/posts/1');

  // Verify content type is JSON
  expect(response.headers()['content-type']).toContain('application/json');
});

test('response time', async ({ request }) => {
  // `requests` exposes response.elapsed; the Playwright API context does not,
  // so the round trip is timed here instead.
  const start = Date.now();
  await request.get('/posts');
  const elapsedSeconds = (Date.now() - start) / 1000;

  // Response should come back in under 3 seconds
  expect(elapsedSeconds).toBeLessThan(3);
});
