// import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs';

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, unique: true, sparse: true },
//   password: { type: String },
//   phone: { type: String, required: true, unique: true },
//   role: { 
//     type: String, 
//     enum: ['superadmin', 'subadmin', 'user'], 
//     default: 'user' 
//   },
//   otp: { type: String },
//   otpExpires: { type: Date },
//   isBlocked: { type: Boolean, default: false },
//   permissions: [{ type: String }],
//   avatar: { type: String, default: "" }
// }, { timestamps: true });

// // ✅ FINAL FIX: 'next' parameter hata diya gaya hai
// userSchema.pre('save', async function () {
//   // Agar password modify nahi hua hai to return kar jao
//   if (!this.isModified('password')) {
//     return;
//   }

//   // Password hash karo
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// userSchema.methods.matchPassword = async function (enteredPassword) {
//   if (!this.password) return false;
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// const User = mongoose.model('User', userSchema);
// export default User;

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        default: 'User' 
    },
    email: { 
        type: String, 
        unique: true, 
        sparse: true // Allows null (Email optional for phone users)
    },
    phone: { 
        type: String, 
        unique: true, 
        sparse: true // Allows null (Phone optional for email users)
    },
    password: { 
        type: String 
    }, 
    role: { 
        type: String, 
        enum: ['user', 'admin', 'subadmin'], 
        default: 'user' 
    },
    avatar: { 
        type: String 
    },
    
    // OTP Fields
    otp: { type: String },
    otpExpires: { type: Date },

    // Auth Method Tracking
    authMethod: { 
        type: String, 
        enum: ['email', 'phone', 'google', 'admin'], 
        default: 'email' 
    },

    isBlocked: { type: Boolean, default: false },
    permissions: [{ type: String }],
    googleId: { type: String }

}, { timestamps: true });

// --- Password Hashing Middleware ---
// FIXED: 'next' parameter hata diya hai taaki error na aaye
userSchema.pre('save', async function () {
    if (!this.isModified('password') || !this.password) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// --- Password Comparison Method ---
userSchema.methods.matchPassword = async function (enteredPassword) {
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;