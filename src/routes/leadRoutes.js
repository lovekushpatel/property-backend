// import express from 'express';
// import { getLeads, createLead, updateLead } from '../controllers/leadController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.route('/')
//   .get(protect, getLeads)
//   .post(protect, createLead);

// router.route('/:id')
//   .patch(protect, adminOnly, updateLead);

// export default router;

import express from 'express';
import { getLeads, createLead, updateLead } from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getLeads)
  .post(protect, createLead);

router.route('/:id')
  .patch(protect, updateLead); // ✅ Sub-Admin bhi update kar sakega (Status Close karne ke liye)

export default router;