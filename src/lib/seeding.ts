import { runSeeding } from '../utils/seeding';

export const seedDatabase = async () => {
  try {
    await runSeeding();
    console.log('Database seeding completed successfully.');
  } catch (error) {
    console.error('Database seeding failed:', error);
  }
};