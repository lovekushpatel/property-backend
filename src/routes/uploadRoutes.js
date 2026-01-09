// import express from 'express';
// import { uploadImage } from '../controllers/uploadController.js';
// import { upload } from '../middleware/uploadMiddleware.js';
// import { protect } from '../middleware/authMiddleware.js';

// const router = express.Router();

// // 'image' woh field name hai jo frontend se form-data me aayega
// router.post('/', protect, upload.single('image'), uploadImage);

// export default router;


import express from 'express';
// Let's rename the controller function for clarity
import { uploadImages } from '../controllers/uploadController.js'; 
import { upload } from '../middleware/uploadMiddleware.js'; // Assuming this is your multer config
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- CHANGES ARE HERE ---
// 1. We use upload.array() instead of upload.single().
// 2. 'images' is the field name the frontend form must use.
// 3. The '5' is the maximum number of files allowed in a single upload. You can change this.
router.post('/', protect, upload.array('images', 5), uploadImages);

export default router;