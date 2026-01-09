// import mongoose from 'mongoose';

// const leadSchema = new mongoose.Schema({
//   propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Or String if user not in DB
//   userName: { type: String, required: true },
//   userPhone: { type: String, required: true },
//   assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   status: { 
//     type: String, 
//     enum: ['open', 'in_progress', 'closed', 'rejected'], 
//     default: 'open' 
//   },
//   notes: [{
//     content: String,
//     createdAt: { type: Date, default: Date.now }
//   }]
// }, { timestamps: true });

// const Lead = mongoose.model('Lead', leadSchema);
// export default Lead;
import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    userName: { type: String, required: true },
    userPhone: { type: String, required: true },
    
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: false },
    propertyTitle: { type: String }, 

    // ✅ CHANGE: Now this is an Array of User IDs
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], 
    
    comments: [{
        text: { type: String },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        createdAt: { type: Date, default: Date.now }
    }],

    status: {
        type: String,
        enum: ['open', 'in_progress', 'closed', 'rejected'],
        default: 'open'
    },
    
    lastUpdatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }

}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);