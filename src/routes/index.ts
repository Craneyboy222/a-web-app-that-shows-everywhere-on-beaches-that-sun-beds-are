import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';
import usersRoutes from './users';

const router = express.Router();

// Mount API routes
router.use('/api', apiRoutes);

// Mount authentication routes
router.use('/auth', authRoutes);

// Mount user management routes
router.use('/users', usersRoutes);

export default router;