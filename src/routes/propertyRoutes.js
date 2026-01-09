// import express from 'express';
// import { 
//     getProperties, 
//     createProperty, 
//     updateProperty, // Import New Function
//     updatePropertyStatus, 
//     deleteProperty,
//     getMyProperties, 
//     assignProperty
// } from '../controllers/propertyController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.route('/')
//   .get( getProperties)
//   .post(protect, createProperty);

// router.get('/my', protect, getMyProperties);

// router.route('/:id')
//     .put(protect, updateProperty)   // ✅ Added PUT for Update
//     .delete(protect, adminOnly, deleteProperty);

// router.route('/:id/status')
//     .patch(protect, adminOnly, updatePropertyStatus);

//     router.patch('/:id/assign', protect, adminOnly, assignProperty);

// export default router;

// import express from 'express';
// import { 
//     getProperties, 
//     createProperty, 
//     updateProperty, 
//     updatePropertyStatus, 
//     deleteProperty,
// } from '../controllers/propertyController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.route('/')
//   .get( getProperties)
//   .post(protect, createProperty);

// router.route('/:id')
//     .put(protect, updateProperty)
//     .delete(protect, deleteProperty); // Removed adminOnly to allow subadmin to delete OWN pending

// router.patch('/:id/status', protect, adminOnly, updatePropertyStatus);

// export default router;

import express from 'express';
import { 
    getProperties, 
    createProperty, 
    updateProperty, 
    updatePropertyStatus, 
    deleteProperty,
} from '../controllers/propertyController.js';
// ✅ यहाँ 'optionalAuth' को import करें
import { protect, adminOnly, optionalAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(optionalAuth, getProperties)  // ✅ यहाँ 'optionalAuth' लगा दिया
  .post(protect, createProperty);

router.route('/:id')
    .put(protect, updateProperty)
    .delete(protect, deleteProperty); 

router.patch('/:id/status', protect, adminOnly, updatePropertyStatus);

export default router;