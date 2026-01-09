import express from 'express';
import { getContent, saveContent } from '../controllers/contentController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:slug', getContent); // Public (App needs to read)
router.post('/', protect, adminOnly, saveContent); // Only Admin updates

export default router;