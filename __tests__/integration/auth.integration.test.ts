import request from 'supertest';
import app from '../src/app';
describe('Authentication Integration Tests', () => {
  it('should register and login a user successfully', async () => {
    const registerResponse = await request(app).post('/api/register').send({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'password123'
    });
    expect(registerResponse.status).toBe(201);

    const loginResponse = await request(app).post('/api/login').send({
      email: 'jane@example.com',
      password: 'password123'
    });
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body).toHaveProperty('token');
  });
});