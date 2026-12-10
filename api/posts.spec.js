import { test, expect } from '../fixtures/api-fixtures.js';
import { apiTestData } from '../utils/api-test-data.js';
import { validateJsonResponse } from '../utils/api-validators.js';

test('GET existing post', async ({ postsClient }) => {
    const response = await postsClient.getPost(apiTestData.existingPostId);

    const responseBody = await validateJsonResponse(response, 200);

    expect(responseBody.id).toBe(apiTestData.existingPostId);
    expect(responseBody.userId).toBe(apiTestData.existingUserId);

    expect(typeof responseBody.title).toBe('string');
    expect(responseBody.title.trim()).not.toBe('');

    expect(typeof responseBody.body).toBe('string');
    expect(responseBody.body.trim()).not.toBe('');
});

test('GET - retrieve a nonexistent post', async ({ postsClient }) => {
    const response = await postsClient.getPost(apiTestData.nonexistentPostId);

    const responseBody = await validateJsonResponse(response, 404);

    expect(responseBody).toEqual({});
});

test('POST - create a new post', async ({ postsClient }) => {
    const payload = apiTestData.createPostPayload;

    const response = await postsClient.createPost(payload);

    const responseBody = await validateJsonResponse(response, 201);

    expect(Number.isInteger(responseBody.id)).toBe(true);
    expect(responseBody.id).toBeGreaterThan(0);
    expect(responseBody.title).toBe(payload.title);
    expect(responseBody.body).toBe(payload.body);
    expect(responseBody.userId).toBe(payload.userId);
});

test('PUT - update an existing post', async ({ postsClient }) => {

    const payload = apiTestData.updatePostPayload;

    const response = await postsClient.updatePost(apiTestData.existingPostId, payload);

    // Validate status code
    const responseBody = await validateJsonResponse(response, 200);

    // Validate response body
    expect(responseBody).toEqual(payload);
});

test('PATCH - partially update an existing post', async ({ postsClient }) => {
    const payload = apiTestData.patchPostPayload;

    // Retrieve the original resource
    const originalResponse = await postsClient.getPost(apiTestData.existingPostId);

    const originalBody = await validateJsonResponse(originalResponse, 200);

    // Send PATCH request
    const response = await postsClient.patchPost(apiTestData.existingPostId, payload);

    const responseBody = await validateJsonResponse(response, 200);

    // Validate the updated title
    expect(responseBody.title).toBe(payload.title);

    // Verify other properties remain unchanged
    expect(responseBody.id).toBe(originalBody.id);
    expect(responseBody.body).toBe(originalBody.body);
    expect(responseBody.userId).toBe(originalBody.userId);
});

test('DELETE - delete an existing post', async ({ postsClient }) => {
    const response = await postsClient.deletePost(apiTestData.existingPostId);

    const responseBody = await validateJsonResponse(response, 200);

    expect(responseBody).toEqual({});
});