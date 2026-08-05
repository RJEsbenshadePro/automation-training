import { test, expect } from '@playwright/test';
import { POST_SCHEMA, USER_SCHEMA, validateSchema } from '../schemas';
import testData from '../test-data.json';

// Port of phase4-api/test_data_driven_api.py

for (const postId of testData.valid_post_ids) {
  test(`valid post id returns 200: ${postId}`, async ({ request }) => {
    const response = await request.get(`/posts/${postId}`);
    expect(response.status()).toBe(200);
    validateSchema(await response.json(), POST_SCHEMA);
  });
}

for (const userId of testData.valid_user_ids) {
  test(`valid user id returns 200: ${userId}`, async ({ request }) => {
    const response = await request.get(`/users/${userId}`);
    expect(response.status()).toBe(200);
    validateSchema(await response.json(), USER_SCHEMA);
  });
}

for (const invalidId of testData.invalid_ids) {
  test(`invalid id returns 404: ${invalidId}`, async ({ request }) => {
    const response = await request.get(`/posts/${invalidId}`);
    expect(response.status()).toBe(404);
  });
}

for (const post of testData.new_posts) {
  test(`create post from data: ${post.title}`, async ({ request }) => {
    const response = await request.post('/posts', { data: post });
    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe(post.title);
    expect(created.userId).toBe(post.userId);
    expect(created).toHaveProperty('id');
  });
}

for (const userId of testData.valid_user_ids) {
  test(`posts for user ${userId} match schema`, async ({ request }) => {
    const response = await request.get('/posts', { params: { userId } });
    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      validateSchema(post, POST_SCHEMA);
    }
  });
}
