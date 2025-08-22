import request from 'supertest';
import app from '../src/app';
describe('API Unit Tests', () => {
  it('GET /api/users should return a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});