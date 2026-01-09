import mongoose from 'mongoose';

const swipeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  action: { type: String, enum: ['liked', 'passed'], required: true },
}, { timestamps: true });

// Ek user ek property ko ek hi baar swipe kar sake
swipeSchema.index({ userId: 1, propertyId: 1 }, { unique: true });

export default mongoose.model('Swipe', swipeSchema);