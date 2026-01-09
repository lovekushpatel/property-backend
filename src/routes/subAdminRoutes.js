import express from 'express';
import { getSubAdmins, updateSubAdmin, deleteSubAdmin } from '../controllers/subAdminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, adminOnly, getSubAdmins);
router.patch('/:id', protect, adminOnly, updateSubAdmin);
router.delete('/:id', protect, adminOnly, deleteSubAdmin);

export default router;