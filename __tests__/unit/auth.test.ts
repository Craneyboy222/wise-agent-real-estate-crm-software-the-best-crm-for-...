import { hashPassword, verifyPassword } from '../src/auth';
describe('Authentication Unit Tests', () => {
  it('should hash the password correctly', () => {
    const password = 'secret';
    const hash = hashPassword(password);
    expect(hash).not.toEqual(password);
  });
  it('should verify the password correctly', () => {
    const password = 'secret';
    const hash = hashPassword(password);
    expect(verifyPassword(password, hash)).toBe(true);
  });
});