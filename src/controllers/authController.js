// import User from '../models/User.js';
// import generateToken from '../utils/generateToken.js';
// import { OAuth2Client } from 'google-auth-library';



// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ---------------------------------------------------
// // 1. MOBILE APP: Email & Password Login / Signup
// // ---------------------------------------------------
// export const appEmailLogin = async (req, res) => {
//   const { email, password, name } = req.body;

//   try {
//     let user = await User.findOne({ email });

//     // Agar user nahi hai, aur password diya hai -> SIGN UP
//     if (!user) {
//         user = await User.create({
//             name: name || 'New User',
//             email,
//             password,
//             authMethod: 'email',
//             role: 'user'
//         });
//     } else {
//         // Agar user hai -> LOGIN (Check Password)
//         if (user.authMethod === 'email' && !(await user.matchPassword(password))) {
//             return res.status(401).json({ message: "Invalid password" });
//         }
//     }

//     res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         avatar: user.avatar,
//         token: generateToken(user._id)
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ---------------------------------------------------
// // 2. MOBILE APP: Phone & OTP Login (Send & Verify)
// // ---------------------------------------------------
// export const sendOtp = async (req, res) => {
//   const { phone } = req.body;
//   if (!phone) return res.status(400).json({ message: "Phone required" });

//   try {
//     let user = await User.findOne({ phone });
//     if (!user) {
//         // Create temporary user without password
//         user = await User.create({ phone, authMethod: 'phone', role: 'user' });
//     }

//     const otp = Math.floor(1000 + Math.random() * 9000).toString();
//     user.otp = otp;
//     user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
//     await user.save();

//     console.log(`OTP for ${phone}: ${otp}`); // SMS Gateway API yahan integrate hogi

//     res.json({ message: "OTP Sent", phone, otp }); // Dev mode me OTP return kar rahe hain
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const verifyOtp = async (req, res) => {
//   const { phone, otp } = req.body;
//   try {
//     const user = await User.findOne({ phone });
//     if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
//         return res.status(400).json({ message: "Invalid or Expired OTP" });
//     }

//     // Clear OTP
//     user.otp = undefined;
//     user.otpExpires = undefined;
//     await user.save();

//     res.json({
//         _id: user._id,
//         name: user.name,
//         phone: user.phone,
//         avatar: user.avatar,
//         token: generateToken(user._id)
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ---------------------------------------------------
// // 3. MOBILE APP: Social Login (Google)
// // ---------------------------------------------------
// export const googleAuth = async (req, res) => {
//   const { idToken } = req.body; // Mobile App se Google ID Token aayega

//   try {
//     // Verify Token with Google
//     // Note: Development me aap is verify step ko skip kar sakte hain agar testing token bhej rahe hain
//     // const ticket = await client.verifyIdToken({
//     //     idToken,
//     //     audience: process.env.GOOGLE_CLIENT_ID, 
//     // });
//     // const { name, email, picture, sub } = ticket.getPayload();

//     // --- TEMPORARY LOGIC FOR TESTING WITHOUT REAL GOOGLE APP ---
//     // Mobile app se direct email/name bhej dena testing ke liye
//     const { email, name, picture, googleId } = req.body; 

//     let user = await User.findOne({ email });

//     if (user) {
//         // Agar user pehle se hai, Google ID link kar do agar nahi hai to
//         if (!user.googleId) {
//             user.googleId = googleId;
//             user.authMethod = 'google';
//             await user.save();
//         }
//     } else {
//         // New User Create karo
//         user = await User.create({
//             name,
//             email,
//             googleId,
//             avatar: picture,
//             authMethod: 'google',
//             role: 'user',
//             password: '' // No password for social
//         });
//     }

//     res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         avatar: user.avatar,
//         token: generateToken(user._id)
//     });

//   } catch (error) {
//     res.status(400).json({ message: "Google Auth Failed", error: error.message });
//   }
// };

// // @desc    Login user
// // @route   POST /api/auth/login
// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });

//     if (user && (await user.matchPassword(password))) {
//       if (user.isBlocked) {
//         return res.status(403).json({ message: 'Account is blocked' });
//       }

//       res.json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         role: user.role,
//         permissions: user.permissions,
//         token: generateToken(user._id),
//       });
//     } else {
//       res.status(401).json({ message: 'Invalid email or password' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc    Create User (Sub-Admin/User) - Protected Route
// // @route   POST /api/auth/create-user
// export const createUser = async (req, res) => {
//   const { name, email, password, phone, role, permissions } = req.body;

//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: 'User already exists' });
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       phone,
//       role: role || 'user',
//       permissions: permissions || []
//     });

//     if (user) {
//       res.status(201).json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         message: "User created successfully"
//       });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// export const updateProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);

//     if (user) {
//       user.name = req.body.name || user.name;
//       user.phone = req.body.phone || user.phone;
      
//       // Avatar Update
//       if (req.body.avatar) {
//         user.avatar = req.body.avatar;
//       }

//       const updatedUser = await user.save();

//       // IMPORTANT: Hum JSON object return kar rahe hain, Array nahi
//       res.json({
//         id: updatedUser._id,
//         name: updatedUser.name,
//         email: updatedUser.email,
//         phone: updatedUser.phone,
//         role: updatedUser.role,
//         avatar: updatedUser.avatar, // Updated Image URL
//         token: req.body.token // Token maintain rakhein
//       });
//     } else {
//       res.status(404).json({ message: 'User not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ✅ CHANGE PASSWORD FUNCTION
// export const changePassword = async (req, res) => {
//   const { currentPassword, newPassword } = req.body;
//   try {
//     const user = await User.findById(req.user._id);

//     if (user && (await user.matchPassword(currentPassword))) {
//       // Hash new password manually here or rely on pre-save hook
//       // Since we assign directly, pre-save hook in User.js will handle hashing
//       user.password = newPassword; 
//       await user.save();
//       res.json({ message: 'Password updated successfully' });
//     } else {
//       res.status(401).json({ message: 'Invalid current password' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const registerUser = async (req, res) => {
//   const { name, email, password, phone, role } = req.body;
//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: 'User already exists' });

//     const user = await User.create({
//       name, email, password, phone, role: role || 'user', permissions: []
//     });

//     if (user) {
//       res.status(201).json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         token: generateToken(user._id),
//       });
//     }
//   } catch (error) { res.status(500).json({ message: error.message }); }
// };


// import User from '../models/User.js';
// import generateToken from '../utils/generateToken.js';
// import { OAuth2Client } from 'google-auth-library';
// import twilio from 'twilio';
// import dotenv from 'dotenv';

// dotenv.config();

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // Twilio Setup (Optional: Only if keys exist)
// const twilioClient = process.env.TWILIO_ACCOUNT_SID 
//     ? new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN) 
//     : null;

// // ==========================================
// // 📱 MOBILE APP AUTHENTICATION
// // ==========================================

// // 1. Email Login for App
// export const appEmailLogin = async (req, res) => {
//   const { email, password, name } = req.body;

//   try {
//     let user = await User.findOne({ email });

//     // SIGN UP Logic
//     if (!user) {
//         if (!password) return res.status(400).json({ message: "Password required" });
        
//         user = await User.create({
//             name: name || 'New User',
//             email,
//             password,
//             authMethod: 'email',
//             role: 'user'
//         });
//     } else {
//         // LOGIN Logic
//         if (user.authMethod === 'email' && !(await user.matchPassword(password))) {
//             return res.status(401).json({ message: "Invalid password" });
//         }
//     }

//     if (user.isBlocked) return res.status(403).json({ message: 'Account Blocked' });

//     res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         avatar: user.avatar,
//         token: generateToken(user._id)
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 2. WhatsApp OTP Sending
// export const sendOtp = async (req, res) => {
//   const { phone } = req.body;
//   if (!phone) return res.status(400).json({ message: "Phone required" });

//   try {
//     let user = await User.findOne({ phone });
//     if (!user) {
//         user = await User.create({ phone, name: 'User', authMethod: 'phone', role: 'user' });
//     }

//     const otp = Math.floor(1000 + Math.random() * 9000).toString();
//     user.otp = otp;
//     user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry
//     await user.save();

//     // --- Twilio WhatsApp Logic ---
//     if (twilioClient && process.env.TWILIO_WHATSAPP_NUMBER) {
//         try {
//             await twilioClient.messages.create({
//                 body: `Your AASMO verification code is: ${otp}`,
//                 from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
//                 to: `whatsapp:${phone}`
//             });
//             console.log(`✅ WhatsApp sent to ${phone}`);
//         } catch (err) {
//             console.error("❌ Twilio Error:", err.message);
//         }
//     }

//     // Always log OTP for development
//     console.log(`🔑 OTP for ${phone}: ${otp}`);

//     res.json({ message: "OTP Sent", phone, otp }); // Dev mode: returning OTP
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 3. Verify OTP
// export const verifyOtp = async (req, res) => {
//   const { phone, otp } = req.body;
//   try {
//     const user = await User.findOne({ phone });
    
//     if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
//         return res.status(400).json({ message: "Invalid or Expired OTP" });
//     }

//     // Clear OTP
//     user.otp = undefined;
//     user.otpExpires = undefined;
//     await user.save();

//     res.json({
//         _id: user._id,
//         name: user.name,
//         phone: user.phone,
//         avatar: user.avatar,
//         token: generateToken(user._id),
//         isNewUser: user.name === 'User' // Flag for frontend to ask name
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 4. Google Login
// export const googleAuth = async (req, res) => {
//   const { email, name, picture, googleId } = req.body; 

//   try {
//     let user = await User.findOne({ email });

//     if (user) {
//         if (!user.googleId) {
//             user.googleId = googleId;
//             user.authMethod = 'google';
//             await user.save();
//         }
//     } else {
//         user = await User.create({
//             name,
//             email,
//             googleId,
//             avatar: picture,
//             authMethod: 'google',
//             role: 'user'
//         });
//     }

//     if (user.isBlocked) return res.status(403).json({ message: 'Account Blocked' });

//     res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         avatar: user.avatar,
//         token: generateToken(user._id)
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Google Auth Failed", error: error.message });
//   }
// };

// // ==========================================
// // 🖥️ ADMIN PANEL AUTHENTICATION
// // ==========================================

// // 5. Admin Login
// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });

//     if (user && (await user.matchPassword(password))) {
//       if (user.isBlocked) {
//         return res.status(403).json({ message: 'Account is blocked' });
//       }

//       res.json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         role: user.role,
//         permissions: user.permissions,
//         avatar: user.avatar,
//         token: generateToken(user._id),
//       });
//     } else {
//       res.status(401).json({ message: 'Invalid email or password' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 6. Create Sub-Admin (Protected)
// export const createUser = async (req, res) => {
//   const { name, email, password, phone, role, permissions } = req.body;

//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: 'User already exists' });
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       phone,
//       role: role || 'user',
//       permissions: permissions || []
//     });

//     if (user) {
//       res.status(201).json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         message: "User created successfully"
//       });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 7. Update Profile
// export const updateProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);

//     if (user) {
//       user.name = req.body.name || user.name;
//       user.phone = req.body.phone || user.phone;
      
//       if (req.body.avatar) {
//         user.avatar = req.body.avatar;
//       }

//       const updatedUser = await user.save();

//       res.json({
//         id: updatedUser._id,
//         name: updatedUser.name,
//         email: updatedUser.email,
//         phone: updatedUser.phone,
//         role: updatedUser.role,
//         avatar: updatedUser.avatar,
//         token: req.body.token 
//       });
//     } else {
//       res.status(404).json({ message: 'User not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 8. Change Password
// export const changePassword = async (req, res) => {
//   const { currentPassword, newPassword } = req.body;
//   try {
//     const user = await User.findById(req.user._id);

//     if (user && (await user.matchPassword(currentPassword))) {
//       user.password = newPassword; 
//       await user.save();
//       res.json({ message: 'Password updated successfully' });
//     } else {
//       res.status(401).json({ message: 'Invalid current password' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 9. Initial Register (For Simulator/Testing)
// export const registerUser = async (req, res) => {
//   const { name, email, password, phone, role } = req.body;
//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: 'User already exists' });

//     const user = await User.create({
//       name, email, password, phone, role: role || 'user', permissions: []
//     });

//     if (user) {
//       res.status(201).json({
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         token: generateToken(user._id),
//       });
//     }
//   } catch (error) { res.status(500).json({ message: error.message }); }
// };

    // import User from '../models/User.js';
    // import generateToken from '../utils/generateToken.js';
    // import sendEmail from '../utils/sendEmail.js';
    // import twilio from 'twilio';
    // import dotenv from 'dotenv';

    // dotenv.config();

    // // Twilio Setup (Optional, agar keys hain tabhi chalega)
    // const twilioClient = process.env.TWILIO_ACCOUNT_SID 
    //     ? new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN) 
    //     : null;

    // // ===========================
    // // 📱 MOBILE APP CONTROLLERS
    // // ===========================

    // // 1. Send OTP (Email or Phone)
    // export const sendOtp = async (req, res) => {
    //     const { email, phone } = req.body;

    //     if (!email && !phone) {
    //         return res.status(400).json({ message: "Please provide Email or Phone" });
    //     }

    //     try {
    //         let user;
            
    //         // --- User Find or Create Logic ---
    //         if (email) {
    //             user = await User.findOne({ email });
    //             if (!user) user = await User.create({ email, authMethod: 'email', name: 'User' });
    //         } else if (phone) {
    //             user = await User.findOne({ phone });
    //             if (!user) user = await User.create({ phone, authMethod: 'phone', name: 'User' });
    //         }

    //         if (user.isBlocked) return res.status(403).json({ message: 'Account Blocked' });

    //         // --- Generate OTP ---
    //         const otp = Math.floor(100000 + Math.random() * 900000).toString();
    //         user.otp = otp;
    //         user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 Min Expiry
    //         await user.save();

    //         // --- Send Email ---
    //         if (email) {
    //             try {
    //                 await sendEmail({
    //                     email: user.email,
    //                     subject: 'AASMO Login OTP',
    //                     message: otp // Sirf OTP bhej rahe hain (sendEmail me HTML formatted hai)
    //                 });
    //             } catch (err) {
    //                 return res.status(500).json({ message: "Failed to send email", error: err.message });
    //             }
    //         }

    //         // --- Send WhatsApp/SMS ---
    //         if (phone && twilioClient) {
    //             try {
    //                 await twilioClient.messages.create({
    //                     body: `Your AASMO code is: ${otp}`,
    //                     from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
    //                     to: `whatsapp:${phone}`
    //                 });
    //             } catch (err) {
    //                 console.error("Twilio Error:", err.message);
    //             }
    //         }

    //         res.status(200).json({
    //             message: `OTP sent successfully to ${email || phone}`,
    //             dev_otp: otp // Testing ke liye (Production me hata dena)
    //         });

    //     } catch (error) {
    //         console.error("Send OTP Error:", error);
    //         res.status(500).json({ message: "Server Error", error: error.message });
    //     }
    // };

    // // 2. Verify OTP
    // export const verifyOtp = async (req, res) => {
    //     const { email, phone, otp, name } = req.body;

    //     try {
    //         let query = {};
    //         if (email) query.email = email;
    //         if (phone) query.phone = phone;

    //         if (Object.keys(query).length === 0) {
    //             return res.status(400).json({ message: "Email or Phone required" });
    //         }

    //         const user = await User.findOne(query);

    //         if (!user) return res.status(404).json({ message: "User not found" });

    //         // OTP Check
    //         if (user.otp !== otp || user.otpExpires < Date.now()) {
    //             return res.status(400).json({ message: "Invalid or Expired OTP" });
    //         }

    //         // Reset OTP
    //         user.otp = undefined;
    //         user.otpExpires = undefined;
    //         if (name) user.name = name; // Update name on first login
            
    //         await user.save();

    //         res.json({
    //             _id: user._id,
    //             name: user.name,
    //             email: user.email,
    //             phone: user.phone,
    //             token: generateToken(user._id),
    //             message: "Login Successful"
    //         });

    //     } catch (error) {
    //         res.status(500).json({ message: error.message });
    //     }
    // };

    // // 3. Google Auth (App)
    // export const googleAuth = async (req, res) => {
    //     const { email, name, picture, googleId } = req.body;
    //     try {
    //         let user = await User.findOne({ email });

    //         if (!user) {
    //             user = await User.create({
    //                 name, email, googleId, avatar: picture, authMethod: 'google'
    //             });
    //         } else {
    //             if (!user.googleId) {
    //                 user.googleId = googleId;
    //                 await user.save();
    //             }
    //         }
    //         res.json({
    //             _id: user._id,
    //             name: user.name,
    //             email: user.email,
    //             token: generateToken(user._id)
    //         });
    //     } catch (error) {
    //         res.status(500).json({ message: error.message });
    //     }
    // };

    // // ===========================
    // // 🖥️ ADMIN PANEL CONTROLLERS
    // // ===========================

    // export const loginUser = async (req, res) => {
    //     const { email, password } = req.body;
    //     try {
    //         const user = await User.findOne({ email });

    //         if (user && (await user.matchPassword(password))) {
    //             res.json({
    //                 _id: user._id,
    //                 name: user.name,
    //                 email: user.email,
    //                 role: user.role,
    //                 token: generateToken(user._id),
    //             });
    //         } else {
    //             res.status(401).json({ message: 'Invalid email or password' });
    //         }
    //     } catch (error) {
    //         res.status(500).json({ message: error.message });
    //     }
    // };

    // export const registerUser = async (req, res) => {
    //     const { name, email, password, role } = req.body;
    //     try {
    //         const userExists = await User.findOne({ email });
    //         if (userExists) return res.status(400).json({ message: 'User already exists' });

    //         const user = await User.create({
    //             name, email, password, role: role || 'user', authMethod: 'admin'
    //         });

    //         res.status(201).json({
    //             _id: user._id,
    //             name: user.name,
    //             email: user.email,
    //             role: user.role,
    //             token: generateToken(user._id),
    //         });
    //     } catch (error) {
    //         res.status(500).json({ message: error.message });
    //     }
    // };

    // // Placeholders (Routes error na dein isliye)
    // export const createUser = async (req, res) => res.json({ message: "Create User API" });
    // export const updateProfile = async (req, res) => res.json({ message: "Update Profile API" });
    // export const changePassword = async (req, res) => res.json({ message: "Change Password API" });



    import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import sendEmail from '../utils/sendEmail.js';
import twilio from 'twilio';
import dotenv from 'dotenv';

dotenv.config();

// Twilio Setup
const twilioClient = process.env.TWILIO_ACCOUNT_SID 
    ? new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN) 
    : null;

// ===========================
// 📱 MOBILE APP CONTROLLERS
// ===========================

export const sendOtp = async (req, res) => {
        const { email, phone } = req.body;

        if (!email && !phone) {
            return res.status(400).json({ message: "Please provide Email or Phone" });
        }

        try {
            let user;
            
            // --- User Find or Create Logic ---
            if (email) {
                user = await User.findOne({ email });
                if (!user) user = await User.create({ email, authMethod: 'email', name: 'User' });
            } else if (phone) {
                user = await User.findOne({ phone });
                if (!user) user = await User.create({ phone, authMethod: 'phone', name: 'User' });
            }

            if (user.isBlocked) return res.status(403).json({ message: 'Account Blocked' });

            // --- Generate OTP ---
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            user.otp = otp;
            user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 Min Expiry
            await user.save();

            // --- Send Email ---
            if (email) {
                try {
                    await sendEmail({
                        email: user.email,
                        subject: 'AASMO Login OTP',
                        message: otp // Sirf OTP bhej rahe hain (sendEmail me HTML formatted hai)
                    });
                } catch (err) {
                    return res.status(500).json({ message: "Failed to send email", error: err.message });
                }
            }

            // --- Send WhatsApp/SMS ---
            if (phone && twilioClient) {
                try {
                    await twilioClient.messages.create({
                        body: `Your AASMO code is: ${otp}`,
                        from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
                        to: `whatsapp:${phone}`
                    });
                } catch (err) {
                    console.error("Twilio Error:", err.message);
                }
            }

            res.status(200).json({
                message: `OTP sent successfully to ${email || phone}`,
                dev_otp: otp // Testing ke liye (Production me hata dena)
            });

        } catch (error) {
            console.error("Send OTP Error:", error);
            res.status(500).json({ message: "Server Error", error: error.message });
        }
    };


export const verifyOtp = async (req, res) => {
    const { email, phone, otp, name } = req.body;
    try {
        let query = {};
        if (email) query.email = email;
        if (phone) query.phone = phone;

        const user = await User.findOne(query);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.otp !== otp || user.otpExpires < Date.now()) {
            return res.status(400).json({ message: "Invalid or Expired OTP" });
        }

        user.otp = undefined;
        user.otpExpires = undefined;
        if (name) user.name = name;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            permissions: user.permissions || [], // ✅ IMPORTANT
            token: generateToken(user._id),
            message: "Login Successful"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const googleAuth = async (req, res) => {
    const { email, name, picture, googleId } = req.body;

    try {
        // 1. Check if user already exists
        let user = await User.findOne({ email });

        if (user) {
            // --- Existing User Logic ---
            
            // A. Block Check
            if (user.isBlocked) {
                return res.status(403).json({ message: 'Your account has been blocked.' });
            }

            // B. Link Google ID (Agar pehle email se banaya tha ab Google se aaya hai)
            if (!user.googleId) {
                user.googleId = googleId;
                if (!user.avatar) user.avatar = picture; // Avatar update only if missing
                await user.save();
            }

        } else {
            // --- New User Logic ---
            user = await User.create({
                name,
                email,
                googleId,
                avatar: picture,
                authMethod: 'google',
                role: 'user',       // Default role
                permissions: []     // Default permissions (empty)
            });
        }

        // 2. Generate Token
        const token = generateToken(user._id);

        // 3. Send Response (Consistent Structure)
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            role: user.role,
            permissions: user.permissions || [], // ✅ IMPORTANT: Sidebar/Access ke liye
            token: token,
            message: "Google Login Successful"
        });

    } catch (error) {
        console.error("Google Auth Error:", error);
        res.status(500).json({ message: "Google Authentication Failed", error: error.message });
    }
};

// ===========================
// 🖥️ ADMIN PANEL CONTROLLERS
// ===========================

// 1. LOGIN (Fixed for Sidebar Visibility)
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            
            if (user.isBlocked) return res.status(403).json({ message: "Account Blocked" });

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                permissions: user.permissions || [], // ✅ YE SABSE ZARURI HAI SIDEBAR KE LIYE
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. CREATE SUB-ADMIN (Only for Super Admin)
export const    createUser = async (req, res) => {
    // Req.body me 'permissions' array aana chahiye (e.g. ['leads', 'properties'])
    const { name, email, password, phone, permissions } = req.body;

    if (req.user.role !== 'superadmin') {
        return res.status(403).json({ message: "Not authorized. Only Super Admin can create users." });
    }

    try {
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        const user = await User.create({
            name, 
            email, 
            phone,
            password, 
            role: 'subadmin', // Always create as subadmin from here
            permissions: permissions || [], // Permissions save karein
            authMethod: 'admin'
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            permissions: user.permissions
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. GET ALL SUB-ADMINS
export const getSubAdmins = async (req, res) => {
    try {
        const subadmins = await User.find({ role: 'subadmin' }).select('-password');
        res.json(subadmins);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. UPDATE SUB-ADMIN
export const updateSubAdmin = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (req.body.name) user.name = req.body.name;
        if (req.body.email) user.email = req.body.email;
        if (req.body.phone) user.phone = req.body.phone;
        if (req.body.permissions) user.permissions = req.body.permissions; // Permissions update
        if (req.body.password) user.password = req.body.password; // Will be hashed by model hook

        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. DELETE SUB-ADMIN
export const deleteSubAdmin = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "Sub-admin removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Placeholders
export const registerUser = async (req, res) => res.status(400).json({ message: "Public registration disabled" });
export const updateProfile = async (req, res) => res.json({ message: "Profile Updated" });
export const changePassword = async (req, res) => res.json({ message: "Password Changed" });