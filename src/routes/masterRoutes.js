import express from 'express';
import { getMasters, createMaster, deleteMaster } from '../controllers/masterController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getMasters); // Public (App needs this list for dropdowns)
router.post('/', protect, adminOnly, createMaster);
router.delete('/:id', protect, adminOnly, deleteMaster);

export default router;