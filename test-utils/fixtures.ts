import { Pool } from 'pg';

const pool = new Pool();

export const resetDatabase = async () => {
  await pool.query('TRUNCATE TABLE Users, Beaches, SunBeds, Bookings, Reviews RESTART IDENTITY CASCADE');
};

export const seedDatabase = async () => {
  await pool.query("INSERT INTO Users (username, password, email) VALUES ('testuser', 'password', 'test@example.com')");
  await pool.query("INSERT INTO Beaches (name, location, description) VALUES ('Sunny Beach', 'SRID=4326;POINT(-80.1918 25.7617)', 'A beautiful sunny beach.')");
  await pool.query('INSERT INTO SunBeds (beach_id, price, amenities) VALUES (1, 20.00, \'{"umbrella": true, "towel": false}\')');
};

beforeEach(async () => {
  await resetDatabase();
  await seedDatabase();
});