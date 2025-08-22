import { Pool } from 'pg';
import { createUser, getUserById } from '../src/services/userService';
import { createContact, getContactById } from '../src/services/contactService';

describe('Database Unit Tests', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({
      user: 'test',
      host: 'localhost',
      database: 'testdb',
      password: 'test',
      port: 5432,
    });
  });

  afterAll(async () => {
    await pool.end();
  });

  test('createUser should insert a new user', async () => {
    const user = await createUser(pool, { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashedpassword' });
    expect(user).toHaveProperty('UserID');
  });

  test('getUserById should return the correct user', async () => {
    const user = await getUserById(pool, 1);
    expect(user.name).toBe('John Doe');
  });

  test('createContact should insert a new contact', async () => {
    const contact = await createContact(pool, { userId: 1, name: 'Jane Doe', email: 'jane@example.com', phone: '1234567890' });
    expect(contact).toHaveProperty('ContactID');
  });

  test('getContactById should return the correct contact', async () => {
    const contact = await getContactById(pool, 1);
    expect(contact.name).toBe('Jane Doe');
  });
});