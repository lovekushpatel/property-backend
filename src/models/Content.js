import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // e.g. 'privacy-policy', 'terms'
  title: { type: String, required: true },
  body: { type: String, required: true }, // HTML or Plain Text
}, { timestamps: true });

export default mongoose.model('Content', contentSchema);