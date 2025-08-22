import { createUser, getUser } from '../src/userService';
describe('User Service Unit Tests', () => {
  it('should create a user successfully', () => {
    const user = createUser({ name: 'John Doe', email: 'john@example.com' });
    expect(user).toHaveProperty('id');
  });
  it('should retrieve a user by ID', () => {
    const user = getUser(1);
    expect(user).toHaveProperty('name', 'John Doe');
  });
});