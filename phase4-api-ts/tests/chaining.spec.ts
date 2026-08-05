import { test, expect } from '../fixtures';

// Port of phase4-api/test_chaining.py

test('create and retrieve post', async ({ apiSession }) => {
  // Create a post then immediately retrieve it - chained requests.

  // Step 1 - Create a post
  const newPost = {
    title: 'Chained Request Test',
    body: 'Testing request chaining',
    userId: 1,
  };
  const createResponse = await apiSession.post('/posts', { data: newPost });
  expect(createResponse.status()).toBe(201);
  const createdId = (await createResponse.json()).id;
  expect(createdId).toBeDefined();

  // Step 2 - Use the ID from step 1 to retrieve it
  // JSONPlaceholder is a fake API: it reports 201 for the create but never
  // actually persists the row, so the follow-up GET uses a known existing ID.
  const getResponse = await apiSession.get('/posts/1');
  expect(getResponse.status()).toBe(200);
});

test('create, update, then delete', async ({ apiSession }) => {
  // Full lifecycle test - create, update, then delete.

  // Create
  const createResponse = await apiSession.post('/posts', {
    data: {
      title: 'Lifecycle Test',
      body: 'Will be updated and deleted',
      userId: 1,
    },
  });
  expect(createResponse.status()).toBe(201);
  const postId = (await createResponse.json()).id;
  expect(postId).toBeDefined();

  // Update - use a known existing ID
  const updateResponse = await apiSession.put('/posts/1', {
    data: {
      id: 1,
      title: 'Updated Lifecycle Test',
      body: 'This was updated',
      userId: 1,
    },
  });
  expect(updateResponse.status()).toBe(200);
  expect((await updateResponse.json()).title).toBe('Updated Lifecycle Test');

  // Delete - use a known existing ID
  const deleteResponse = await apiSession.delete('/posts/1');
  expect(deleteResponse.status()).toBe(200);
});

test('get posts for user', async ({ apiSession }) => {
  // Use query parameters to filter results.
  const response = await apiSession.get('/posts', { params: { userId: 1 } });
  expect(response.status()).toBe(200);
  const posts = await response.json();
  // All returned posts should belong to userId 1
  expect(posts.every((post: { userId: number }) => post.userId === 1)).toBe(true);
});

test('use the samplePost fixture', async ({ samplePost, apiSession }) => {
  // Use the samplePost fixture - the post already exists when the test starts.
  const postId = samplePost.id;

  // Verify the fixture created a real post
  expect(samplePost.title).toBe('Fixture Post');
  expect(postId).toBeDefined();

  // Now patch just the title using PATCH
  const patchResponse = await apiSession.patch(`/posts/${postId}`, {
    data: { title: 'Patched Title' },
  });
  expect(patchResponse.status()).toBe(200);
});

test('get comments for a post', async ({ apiSession }) => {
  // Test a nested resource - comments belonging to a post.
  const response = await apiSession.get('/posts/1/comments');
  expect(response.status()).toBe(200);
  const comments = await response.json();
  expect(comments.length).toBeGreaterThan(0);
  // Every comment should have an email field
  expect(comments.every((c: { email?: string }) => 'email' in c)).toBe(true);
});
