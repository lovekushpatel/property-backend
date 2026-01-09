import express from 'express';
import { getBookings, createBooking, updateBookingStatus } from '../controllers/bookingController.js'; // Import new function
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getBookings)
    .post(protect, createBooking);

router.route('/:id').patch(protect, adminOnly, updateBookingStatus); // New Route

export default router;