import request from 'supertest';
import app from '../src/app';
describe('User Integration Tests', () => {
  it('should create and retrieve a user', async () => {
    const createResponse = await request(app).post('/api/users').send({
      name: 'Alice',
      email: 'alice@example.com'
    });
    expect(createResponse.status).toBe(201);

    const getResponse = await request(app).get(`/api/users/${createResponse.body.id}`);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body).toHaveProperty('name', 'Alice');
  });
});