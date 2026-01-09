// import express from 'express';
// import { 
//     loginUser, registerUser, createUser, updateProfile, changePassword, // Admin Functions
//     appEmailLogin, sendOtp, verifyOtp, googleAuth // New Mobile App Functions
// } from '../controllers/authController.js';
// import { protect, adminOnly } from '../middleware/authMiddleware.js';

// const router = express.Router();

// // --- ADMIN PANEL ROUTES ---
// router.post('/login', loginUser);
// router.post('/register', registerUser);
// router.post('/create-user', protect, adminOnly, createUser);
// router.put('/profile', protect, updateProfile);
// router.put('/change-password', protect, changePassword);

// // --- MOBILE APP ROUTES ---
// router.post('/app/login', appEmailLogin); 
// router.post('/app/send-otp', sendOtp);    
// router.post('/app/verify-otp', verifyOtp);
// router.post('/app/google', googleAuth);   

// export default router;
import express from 'express';
import { 
    sendOtp, 
    verifyOtp, 
    googleAuth, 
    loginUser, 
    createUser, // Create Sub Admin
    getSubAdmins, // Get List
    updateSubAdmin, // Update
    deleteSubAdmin, // Delete
    updateProfile,
    changePassword 
} from '../controllers/authController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- Mobile App Routes ---
router.post('/app/send-otp', sendOtp);
router.post('/app/verify-otp', verifyOtp);
router.post('/app/google', googleAuth);

// --- Admin Panel Auth ---
router.post('/login', loginUser);

// --- Sub-Admin Management (Admin Only) ---
router.post('/create-user', protect, adminOnly, createUser);
router.get('/subadmins', protect, adminOnly, getSubAdmins);
router.put('/subadmins/:id', protect, adminOnly, updateSubAdmin);
router.delete('/subadmins/:id', protect, adminOnly, deleteSubAdmin);

// --- Profile ---
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

export default router;