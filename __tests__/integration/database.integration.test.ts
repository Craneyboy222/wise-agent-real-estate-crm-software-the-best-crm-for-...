import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/users should return a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/users should create a new user', async () => {
    const newUser = { name: 'Alice', email: 'alice@example.com', password: '123456' };
    const response = await request(app).post('/api/users').send(newUser);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('UserID');
  });

  test('GET /api/contacts should return a list of contacts', async () => {
    const response = await request(app).get('/api/contacts');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/contacts should create a new contact', async () => {
    const newContact = { userId: 1, name: 'Bob', email: 'bob@example.com', phone: '0987654321' };
    const response = await request(app).post('/api/contacts').send(newContact);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('ContactID');
  });
});