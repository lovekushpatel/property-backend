import express from 'express';
import authRoutes from './authRoutes.js';
import propertyRoutes from './propertyRoutes.js';
import leadRoutes from './leadRoutes.js';
import bookingRoutes from './bookingRoutes.js';
import statsRoutes from './statsRoutes.js';
import uploadRoutes from './uploadRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import fareRoutes from './fareRoutes.js';
import enquiryRoutes from './enquiryRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import swipeRoutes from './swipeRoutes.js';
import userRoutes from './userRoutes.js';
import settingRoutes from './settingRoutes.js';
import subAdminRoutes from './subAdminRoutes.js';
import exportRoutes from './exportRoutes.js'; // Agar aapne pichle step me banaya tha
// New Imports
import masterRoutes from './masterRoutes.js';
import contentRoutes from './contentRoutes.js';
import sellerRoutes from './sellerRoutes.js';


const router = express.Router();

router.use('/auth', authRoutes);
router.use('/properties', propertyRoutes);
router.use('/leads', leadRoutes);
router.use('/bookings', bookingRoutes);
router.use('/stats', statsRoutes);
router.use('/upload', uploadRoutes);
router.use('/payments', paymentRoutes);
router.use('/fares', fareRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/notifications', notificationRoutes);
router.use('/swipes', swipeRoutes);
router.use('/user', userRoutes);
router.use('/settings', settingRoutes);
router.use('/subadmins', subAdminRoutes);
router.use('/export', exportRoutes); 

router.use('/masters', masterRoutes); 
router.use('/content', contentRoutes);
router.use('/sellers', sellerRoutes);


export default router;