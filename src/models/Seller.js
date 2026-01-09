// import mongoose from 'mongoose';

// const sellerSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   companyName: { type: String },
//   email: { type: String, required: true, unique: true },
//   phone: { type: String, required: true },
//     image: { 
//     type: String, 
//     default: '' // Default to an empty string
//   } ,
//   address: { type: String },
//   propertySource: { type: String }, // e.g., 'Direct', 'Broker', 'Online'
//   isActive: { type: Boolean, default: true }
// }, { timestamps: true });

// const Seller = mongoose.model('Seller', sellerSchema);
// export default Seller;


import mongoose from 'mongoose';

const sellerSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true // Naam zaroori hai
  },
  companyName: { 
    type: String // Company ka naam optional hai
  },
  phone: { 
    type: String // Phone optional hai
  },
  // --- YAHAN FIX KIYA GAYA HAI ---
  email: {
    type: String,
    // required: true, // Is line ko ya to hata dein ya false kar dein
    unique: true, // Email unique hona chahiye (optional, par achha practice hai)
    sparse: true // Yeh 'unique' ko allow karta hai null values ke saath
  },
  image: { 
    type: String, 
    default: '' 
  } 
}, { 
  timestamps: true 
});

const Seller = mongoose.model('Seller', sellerSchema);
export default Seller;