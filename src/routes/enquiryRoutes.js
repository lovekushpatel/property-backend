// import express from 'express';
// import { getEnquiries, createEnquiry, resolveEnquiry } from '../controllers/enquiryController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.post('/', createEnquiry); // Public (Login optional inside controller logic)
// router.get('/', protect, adminOnly, getEnquiries); // Admin Only
// router.patch('/:id', protect, adminOnly, resolveEnquiry); // Admin Only

// export default router;

import express from 'express';
import { getEnquiries, createEnquiry, updateEnquiryStatus } from '../controllers/enquiryController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, adminOnly, getEnquiries) // Admin Panel: Only admins see all enquiries
    .post(createEnquiry); // Public API: Anyone can create an enquiry

router.route('/:id')
    .patch(protect, adminOnly, updateEnquiryStatus);

export default router;