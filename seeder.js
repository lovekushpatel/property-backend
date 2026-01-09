import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import connectDB from './src/config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    const adminEmail = process.env.SUPER_ADMIN_EMAIL;
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD;

    const userExists = await User.findOne({ email: adminEmail });

    if (userExists) {
      console.log('⚠️ Super Admin already exists!');
      process.exit();
    }

    // Note: Password will be hashed by User model pre-save hook automatically
    // when using .create() or .save() on a document instance
    
    await User.create({
      name: 'Super Admin',
      email: adminEmail,
      password: adminPassword,
      phone: '+91 0000000000',
      role: 'superadmin',
      permissions: ['all'],
      isBlocked: false
    });

    console.log('✅ Super Admin Created Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();