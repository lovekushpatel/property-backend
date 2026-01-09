import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  companyName: { type: String, default: 'AASMO Property' },
  contactEmail: { type: String, default: 'info@aasmo.in' },
  contactPhone: { type: String, default: '+91 0000000000' },
  address: { type: String, default: 'Indore, MP' },
  
  // Feature Toggles (Settings Page ke liye)
  paymentMethods: {
    upi: { type: Boolean, default: true },
    card: { type: Boolean, default: true },
    manual: { type: Boolean, default: true }
  },
  security: {
    twoFactor: { type: Boolean, default: false },
    sessionTimeout: { type: Boolean, default: true }
  }
}, { timestamps: true });

export default mongoose.model('Setting', settingSchema);