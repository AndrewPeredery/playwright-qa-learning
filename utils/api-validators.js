import { expect } from '@playwright/test';

export async function validateJsonResponse(response, expectedStatus) {
    expect(response.status()).toBe(expectedStatus);

    expect(response.headers()['content-type']).toContain('application/json');

    return await response.json();
}