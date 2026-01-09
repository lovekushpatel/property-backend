// import express from 'express';
// import { getSellers, createSeller, updateSeller, deleteSeller } from '../controllers/sellerController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.route('/')
//     .get(protect, adminOnly, getSellers)
//     .post(protect, adminOnly, createSeller);

// router.route('/:id')
//     .put(protect, adminOnly, updateSeller)
//     .delete(protect, adminOnly, deleteSeller);

// export default router;




import express from 'express';
import { getSellers, createSeller, updateSeller, deleteSeller } from '../controllers/sellerController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- CHANGES ARE HERE ---

// GET is protected but available to all logged-in roles (subadmin can now see the list)
router.get('/', protect, getSellers); 

// POST is restricted to admins only (only admins can add new sellers)
router.post('/', protect, adminOnly, createSeller);

// PUT and DELETE are also restricted to admins only
router.route('/:id')
    .put(protect, adminOnly, updateSeller)
    .delete(protect, adminOnly, deleteSeller);

export default router;