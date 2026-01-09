import mongoose from 'mongoose';

const masterSchema = new mongoose.Schema({
  type: { type: String, enum: ['category', 'amenity'], required: true }, // Kya hai ye?
  name: { type: String, required: true }, // e.g. "Villa" or "Swimming Pool"
  icon: { type: String }, // Optional icon URL
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Prevent duplicate names within same type
masterSchema.index({ type: 1, name: 1 }, { unique: true });

export default mongoose.model('Master', masterSchema);