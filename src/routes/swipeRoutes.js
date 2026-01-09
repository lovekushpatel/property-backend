import express from 'express';
import { recordSwipe, getSwipeFeed } from '../controllers/swipeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, recordSwipe);      // Swipe karna (Like/Pass)
router.get('/feed', protect, getSwipeFeed);  // Un-swiped properties lana

export default router;