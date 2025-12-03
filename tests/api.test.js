const request = require('supertest');
const app = require('../src/index');

jest.setTimeout(5000);

describe('LinkShrink API - Health Check & Validation', () => {
  test('✓ GET /health returns ok status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
  });

  test('✓ Invalid URL returns 400', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({ url: 'not-a-url' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  test('✓ Credentials in URL are rejected', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://user:pass@example.com' });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('credentials');
  });

  test('✓ Private network URLs are rejected', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({ url: 'http://localhost:8080' });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('Private');
  });

  test('✓ Missing URL returns 400', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('required');
  });

  test('✓ Invalid slug format is rejected', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({
        url: 'https://example.com',
        preferredSlug: 'ab', // Too short
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('format');
  });

  test('✓ Invalid brand format is rejected', async () => {
    const response = await request(app)
      .post('/api/shorten')
      .send({
        url: 'https://example.com',
        brand: 'ab', // Too short
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('brand');
  });

  test('✓ Non-existent link returns 404', async () => {
    const response = await request(app).get('/nonexistent-link-xyz');
    expect(response.status).toBe(404);
  });

  test('✓ Non-existent stats returns 404', async () => {
    const response = await request(app).get('/api/stats/nonexistent');
    expect(response.status).toBe(404);
  });

  test('✓ Non-existent brand verification returns 404', async () => {
    const response = await request(app).get('/api/brands/verify-status?domain=fake.com');
    expect(response.status).toBe(404);
  });
});
