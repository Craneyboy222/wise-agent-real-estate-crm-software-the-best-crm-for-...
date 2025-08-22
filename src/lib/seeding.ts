import { seedDatabase } from '../utils/seeding';

seedDatabase().then(() => {
  console.log('Database seeded successfully');
}).catch(err => {
  console.error('Error seeding database', err);
});