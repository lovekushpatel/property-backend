import mongoose from 'mongoose';

const fareSchema = new mongoose.Schema({
  areaName: { type: String, required: true, unique: true }, // e.g. "Vijay Nagar"
  amount: { type: Number, required: true }, // e.g. 500
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Fare', fareSchema);