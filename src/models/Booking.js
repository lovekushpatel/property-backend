import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  propertyTitle: { type: String }, // redundant store for quick access
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: { type: String },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  fare: { type: Number, default: 0 },
  vehicleOption: { type: String, enum: ['provided', 'own'], default: 'own' },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'completed', 'cancelled'], 
    default: 'pending' 
  },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);