/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  dbConnectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/beachapp',
  stripeApiKey: process.env.STRIPE_API_KEY || 'your-stripe-key',
  mapApiKey: process.env.MAP_API_KEY || 'your-map-api-key',
};