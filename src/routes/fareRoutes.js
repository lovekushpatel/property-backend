import express from 'express';
import { getFares, saveFare, deleteFare } from '../controllers/fareController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public can see fares, but only Admin can edit
router.get('/', getFares);
router.post('/', protect, adminOnly, saveFare);
router.delete('/:id', protect, adminOnly, deleteFare);

export default router;