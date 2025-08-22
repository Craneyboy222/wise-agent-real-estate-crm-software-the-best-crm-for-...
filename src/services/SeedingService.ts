import DatabaseService from './DatabaseService';

class SeedingService {
  public async seed() {
    try {
      // Example seeding data
      await DatabaseService.query(`INSERT INTO Users (Name, Email, PasswordHash) VALUES ('Admin User', 'admin@example.com', 'hashed_password');`);
      console.log('Seeding completed.');
    } catch (error) {
      console.error('Seeding failed', error);
      throw error;
    }
  }
}

export default new SeedingService();