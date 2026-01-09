import express from 'express';
import { exportLeads } from '../controllers/exportController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/leads', protect, adminOnly, exportLeads);

export default router;