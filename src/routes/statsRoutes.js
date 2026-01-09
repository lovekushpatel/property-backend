import express from 'express';
import { getDashboardStats, getGraphData, getRevenueGraphData, getPropertyStats } from '../controllers/statsController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, adminOnly, getDashboardStats);
router.get('/graphs', protect, adminOnly, getGraphData);         // Leads Bar Chart
router.get('/revenue', protect, adminOnly, getRevenueGraphData); // Revenue Area Chart
router.get('/property-dist', protect, adminOnly, getPropertyStats); // Pie Chart

export default router;