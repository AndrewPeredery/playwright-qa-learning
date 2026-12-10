import { test as base, expect } from '@playwright/test';
import { PostsClient } from '../clients/PostsClient.js';

export const test = base.extend({
  postsClient: async ({ request }, use) => {
    const postsClient = new PostsClient(request);

    await use(postsClient);
  },
});

export { expect };