import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import request from 'supertest';
import { createApp } from '../src/app';

describe('${{ values.name }}', () => {
  const app = createApp();

  it('returns healthy status', async () => {
    const response = await request(app).get('/health');

    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'ok');
    assert.equal(response.body.service, '${{ values.name }}');
  });

  it('returns a greeting', async () => {
    const response = await request(app).get('/api/v1/hello?name=Backstage');

    assert.equal(response.status, 200);
    assert.equal(response.body.message, 'Hello, Backstage!');
  });
});
