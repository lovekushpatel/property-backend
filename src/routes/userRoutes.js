import express from 'express';
import { getMyBookings, getMyFavorites, getAllUsers, toggleBlockUser } from '../controllers/userController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// App Routes
router.get('/bookings', protect, getMyBookings);
router.get('/favorites', protect, getMyFavorites);

// Admin Routes
router.get('/all', protect, adminOnly, getAllUsers); // New
router.patch('/:id/block', protect, adminOnly, toggleBlockUser); // New

export default router;