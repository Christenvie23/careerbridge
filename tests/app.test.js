
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import app from '../src/app.js';

// Test 1: API homepage
test('GET / should return the CareerBridge welcome message', async function () {
    const response = await request(app).get('/');

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.message, 'Welcome to CareerBridge API');
    assert.equal(response.body.environment, 'development');
});

// Test 2: Health endpoint
test('GET /api/health should confirm that the API is running', async function () {
    const response = await request(app).get('/api/health');

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.message, 'CareerBridge API is running');
});

// Test 3: Unknown routes
test('Unknown routes should return a 404 response', async function () {
    const response = await request(app).get('/api/unknown');

    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, 'Route not found');
});

// Test 4: Security headers
test('API responses should include security headers', async function () {
    const response = await request(app).get('/');

    assert.ok(response.headers['x-content-type-options']);
});
