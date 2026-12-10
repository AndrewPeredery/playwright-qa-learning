export const apiTestData = {
  existingPostId: 1,
  nonexistentPostId: 9999,
  existingUserId: 1,

  createPostPayload: {
    title: 'QA Automation with Playwright',
    body: 'Learning automated API testing',
    userId: 1
  },

  updatePostPayload: {
    id: 1,
    title: 'Updated QA Automation title',
    body: 'Updated post content',
    userId: 1
  },

  patchPostPayload: {
    title: 'Updated title using PATCH'
  }
};