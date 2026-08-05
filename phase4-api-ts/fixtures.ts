import { test as base, type APIRequestContext, expect } from '@playwright/test';

// Port of phase4-api/conftest.py
//
// The `base_url` fixture is now `baseURL` in playwright.config.ts.
// The `api_session` fixture (a requests.Session with shared headers) becomes a
// dedicated APIRequestContext - same idea: one connection-reusing client with
// headers applied to every call, disposed when the test ends.

export const BASE_URL = 'https://jsonplaceholder.typicode.com';

export type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

type Fixtures = {
  apiSession: APIRequestContext;
  samplePost: Post;
};

export const test = base.extend<Fixtures>({
  /** Returns an API context with shared headers. */
  apiSession: async ({ playwright }, use) => {
    const session = await playwright.request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    await use(session);
    await session.dispose();
  },

  /** Creates a post and returns it for use in tests. */
  samplePost: async ({ apiSession }, use) => {
    const newPost = {
      title: 'Fixture Post',
      body: 'Created by a pytest fixture',
      userId: 1,
    };
    const response = await apiSession.post('/posts', { data: newPost });
    expect(response.status()).toBe(201);
    await use((await response.json()) as Post);
  },
});

export { expect } from '@playwright/test';
