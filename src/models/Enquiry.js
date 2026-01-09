// import mongoose from 'mongoose';

// const enquirySchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional (Guest bhi ho sakta hai)
//   name: { type: String, required: true },
//   phone: { type: String, required: true },
//   message: { type: String, required: true },
//   type: { type: String, enum: ['buy', 'sell', 'support'], default: 'support' },
//   propertyDetails: { type: String }, // Agar sell karna chahta hai to details
//   status: { type: String, enum: ['open', 'resolved'], default: 'open' },
// }, { timestamps: true });

// export default mongoose.model('Enquiry', enquirySchema);


import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    userName: { type: String, required: true },
    userEmail: { type: String },
    userPhone: { type: String, required: true },
    
    // Property specific details (if enquiry came from a property page)
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    propertyTitle: { type: String },
    
    message: { type: String },
    
    status: {
        type: String,
        enum: ['open', 'resolved', 'rejected'],
        default: 'open'
    },
    
    // Track if it was converted to a lead
    convertedToLead: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Enquiry', enquirySchema);