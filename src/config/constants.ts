/* Constants configuration */
export const APP_NAME = 'SunBedFinder';
export const API_BASE_URL = '/api';
export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr', 'de'];
export const DEFAULT_LANGUAGE = 'en';
export const JWT_SECRET = process.env.JWT_SECRET || 'defaultSecretKey';
export const JWT_EXPIRY = '1h';
export const MAP_API_KEY = process.env.MAP_API_KEY;
export const PAYMENT_PROVIDER = 'Stripe';