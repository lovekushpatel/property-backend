import express from 'express';
import { getSettings, updateSettings } from '../controllers/settingController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getSettings); // Public (App needs to know company info)
router.put('/', protect, adminOnly, updateSettings); // Only Admin can update

export default router;