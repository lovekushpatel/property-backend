// import mongoose from 'mongoose';

// const propertySchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: { type: String },
//   city: { type: String, required: true },
//   area: { type: String, required: true },
//   category: { 
//     type: String, 
//     enum: ['villa', 'plot', 'flat', 'commercial', 'farmhouse'], 
//     required: true 
//   },
//   price: { type: Number, required: true },
//   images: [{ type: String }],
//   amenities: [{ type: String }],
//   sellerName: { type: String },
//   status: { 
//     type: String, 
//     enum: ['pending', 'approved', 'rejected', 'published'], 
//     default: 'pending' 
//   },
//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
// }, { timestamps: true });

// const Property = mongoose.model('Property', propertySchema);
// export default Property;
// import mongoose from 'mongoose';

// const propertySchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: { type: String },
//   city: { type: String, required: true },
//   area: { type: String, required: true }, 
  
//   location: {
//     lat: { type: Number, default: 0 }, 
//     lng: { type: Number, default: 0 }, 
//     address: { type: String } 
//   },

//   category: { 
//     type: String, 
//     enum: ['villa', 'plot', 'flat', 'commercial', 'farmhouse'], 
//     required: true 
//   },
  
//   price: { type: Number, required: true },
//   buyingRate: { type: Number },
  
//   images: [{ type: String }],
//   amenities: [{ type: String }],
  
//   sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller' }, 
//   sellerName: { type: String },
  
//   status: { 
//     type: String, 
//     enum: ['pending', 'approved', 'rejected', 'published', 'sold'], 
//     default: 'pending' 
//   },
  
//   isLocked: { type: Boolean, default: false },

//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 

// }, { 
//   timestamps: true,
//   toJSON: { virtuals: true }, 
//   toObject: { virtuals: true }
// });

// propertySchema.virtual('googleMapUrl').get(function () {
//   if (this.location && this.location.lat && this.location.lng) {
//     return `https://www.google.com/maps/search/?api=1&query=${this.location.lat},${this.location.lng}`;
//   }
//   return null;
// });

// const Property = mongoose.model('Property', propertySchema);
// export default Property;
import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  city: { type: String, required: true },
  area: { type: String, required: true },

  location: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 },
    address: { type: String }
  },

  constructionStatus: {
    type: String,
    enum: ['Under-construction', 'Constructed', 'Both'],
    required: true
  },
  size: {
    type: String,
    enum: ['1BHK', '2BHK', '3BHK+'],
    required: true
  },
  
  // ✅ PRICING LOGIC
  budget: { type: Number, required: true }, // Current Selling Price (Super Admin can change)
  originalBudget: { type: Number },         // Price requested by Sub-Admin (History)
  buyingRate: { type: Number },             // Internal Buying Cost

  images: [{ type: String }],
  amenities: [{ type: String }],

  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller' },
  
  status: {
    type: String,
    enum: ['pending', 'rejected', 'published', 'sold'],
    default: 'pending'
  },

  isLocked: { type: Boolean, default: false }, // True if Sold

  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

propertySchema.virtual('googleMapUrl').get(function () {
  if (this.location && this.location.lat && this.location.lng !== 0) {
    return `https://www.google.com/maps/search/?api=1&query=${this.location.lat},${this.location.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${this.area},${this.city}`;
});

const Property = mongoose.model('Property', propertySchema);
export default Property;