import { test, expect } from '@playwright/test';
import { PostsClient } from '../clients/PostsClient.js';

test('GET - retrieve an existing post', async ({ request }) => {
    const postsClient = new PostsClient(request);
    const response = await postsClient.getPost(1);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);

    expect(typeof responseBody.title).toBe('string');
    expect(responseBody.title.trim()).not.toBe('');

    expect(typeof responseBody.body).toBe('string');
    expect(responseBody.body.trim()).not.toBe('');
});

test('GET - retrieve a nonexistent post', async ({ request }) => {

    // Send GET request
    const postsClient = new PostsClient(request);
    const response = await postsClient.getPost(9999); // Assuming post with ID 9999 does not exist

    // Validate HTTP status code
    expect(response.status()).toBe(404);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Parse JSON response
    const responseBody = await response.json();

    // Validate response body
    expect(responseBody).toEqual({});
});

test('POST - create a new post', async ({ request }) => {

    const payload = {
        title: 'QA Automation with Playwright',
        body: 'Learning automated API testing',
        userId: 1
    };

    const postsClient = new PostsClient(request);
    const response = await postsClient.createPost(payload);

    // Validate status code
    expect(response.status()).toBe(201);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Parse JSON response
    const responseBody = await response.json();

    // Validate response properties
    expect(Number.isInteger(responseBody.id)).toBe(true);
    expect(responseBody.id).toBeGreaterThan(0);
    expect(responseBody.title).toBe(payload.title);
    expect(responseBody.body).toBe(payload.body);
    expect(responseBody.userId).toBe(payload.userId);
});

test('PUT - update an existing post', async ({ request }) => {

    const payload = {
        id: 1,
        title: 'Updated QA Automation title',
        body: 'Updated post content',
        userId: 1
    };

    // Send PUT request
    const postsClient = new PostsClient(request);
    const response = await postsClient.updatePost(1, payload);

    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Parse JSON response
    const responseBody = await response.json();


    expect(responseBody).toEqual(payload);
});

test('PATCH - partially update an existing post', async ({ request }) => {

    const payload = {
        title: 'Updated title using PATCH'
    };

    const postsClient = new PostsClient(request);

    // Retrieve the original resource
    const originalResponse = await postsClient.getPost(1);
    expect(originalResponse.status()).toBe(200);

    const originalBody = await originalResponse.json();

    // Send PATCH request
    const response = await postsClient.patchPost(1, payload);


    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Parse JSON response
    const responseBody = await response.json();

    // Validate the updated title
    expect(responseBody.title).toBe(payload.title);

    // Verify other properties remain unchanged
    expect(responseBody.id).toBe(originalBody.id);
    expect(responseBody.body).toBe(originalBody.body);
    expect(responseBody.userId).toBe(originalBody.userId);
});

test('DELETE - delete an existing post', async ({ request }) => {

    // Send DELETE request
    const postsClient = new PostsClient(request);
    const response = await postsClient.deletePost(1);

    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Parse JSON response
    const responseBody = await response.json();

    // Validate response body
    expect(responseBody).toEqual({});

});