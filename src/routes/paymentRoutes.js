import express from 'express';
import { getPayments, createPayment, updatePaymentStatus } from '../controllers/paymentController.js'; // Import new function
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, adminOnly, getPayments)
  .post(protect, createPayment);

router.route('/:id').patch(protect, adminOnly, updatePaymentStatus); // New Route

export default router;