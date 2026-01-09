// import Property from '../models/Property.js';
// import User from '../models/User.js';

// // @desc    Get all properties
// // @route   GET /api/properties
// export const getProperties = async (req, res) => {
//   try {
//     const { keyword, city, category } = req.query;
//     let query = {};

//     // ✅ FIXED: Role Based Filtering for Sub-Admin
//     if (req.user.role === 'subadmin') {
//         // Subadmin को सिर्फ वही दिखेंगी जो उसे assigned हैं
//         query.assignedTo = req.user._id; 
//     } else if (req.user.role === 'user') {
//         query.status = 'published';
//     }

//     if (keyword) {
//       query.$or = [
//         { title: { $regex: keyword, $options: 'i' } },
//         { description: { $regex: keyword, $options: 'i' } },
//         { area: { $regex: keyword, $options: 'i' } }
//       ];
//     }
//     if (city) query.city = { $regex: city, $options: 'i' };
//     if (category && category !== 'all') query.category = category;

//     // ✅ FIXED: Populate Seller and AssignedTo
//     const properties = await Property.find(query)
//       .populate('createdBy', 'name email')
//       .populate('sellerId', 'name companyName') // अब Frontend को पूरा Seller Object मिलेगा
//       .populate('assignedTo', 'name')
//       .sort({ createdAt: -1 });

//     const formatted = properties.map(p => ({
//         id: p._id,
//         ...p._doc
//     }));
    
//     res.json(formatted);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };



// // @desc    Create a property
// // @route   POST /api/properties
// // export const createProperty = async (req, res) => {
// //   try {
// //     const property = new Property({
// //       ...req.body,
// //       createdBy: req.user._id,
// //       // Superadmin ki property direct approve, user ki pending
// //       status: req.user.role === 'superadmin' ? 'approved' : 'pending'
// //     });

// //     const createdProperty = await property.save();
// //     res.status(201).json(createdProperty);
// //   } catch (error) {
// //     res.status(400).json({ message: error.message });
// //   }
// // };
// export const createProperty = async (req, res) => {
//   try {
//     const { location, sellerId, ...otherData } = req.body;

//     const property = new Property({
//       ...otherData,
//       // ✅ Handle Empty Seller ID
//       sellerId: sellerId || undefined, 
//       location: {
//           lat: location?.lat || 0,
//           lng: location?.lng || 0,
//           address: location?.address || ''
//       },
//       createdBy: req.user._id,
//       status: req.user.role === 'superadmin' ? 'published' : 'pending'
//     });

//     const createdProperty = await property.save();
//     res.status(201).json(createdProperty);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };


// // @desc    Update property status (Approve/Reject)
// // @route   PATCH /api/properties/:id/status
// export const updatePropertyStatus = async (req, res) => {
//     try {
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({message: "Property not found"});
//         property.status = req.body.status;
//         await property.save();
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };


// // @desc    Delete property
// // @route   DELETE /api/properties/:id
// export const deleteProperty = async (req, res) => {
//     try {
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({message: "Property not found"});
//         await property.deleteOne();
//         res.json({ message: 'Property removed' });
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };


// export const toggleFavorite = async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);
//     const propertyId = req.params.id;

//     // Note: User model me 'favorites' array add karna padega (neeche dekhein)
//     if (user.favorites.includes(propertyId)) {
//       user.favorites = user.favorites.filter(id => id.toString() !== propertyId);
//       await user.save();
//       res.json({ message: 'Removed from favorites', isFavorite: false });
//     } else {
//       user.favorites.push(propertyId);
//       await user.save();
//       res.json({ message: 'Added to favorites', isFavorite: true });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// export const getMyProperties = async (req, res) => {
//     try {
//         const properties = await Property.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
//         const formatted = properties.map(p => ({ id: p._id, ...p._doc }));
//         res.json(formatted);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// export const updateProperty = async (req, res) => {
//     try {
//         const { 
//             title, description, city, area, category, price, buyingRate,
//             images, sellerId, location 
//         } = req.body;
        
//         const property = await Property.findById(req.params.id);
//         if (!property) return res.status(404).json({ message: "Property not found" });

//         if(title) property.title = title;
//         if(description) property.description = description;
//         if(city) property.city = city;
//         if(area) property.area = area;
//         if(category) property.category = category;
//         if(price) property.price = price;
//         if(buyingRate) property.buyingRate = buyingRate;
        
//         // ✅ Handle Seller Update (Null allowed)
//         if(sellerId !== undefined) property.sellerId = sellerId;

//         if (location) {
//             property.location = {
//                 lat: location.lat || property.location.lat,
//                 lng: location.lng || property.location.lng,
//                 address: location.address || property.location.address
//             };
//         }
        
//         if (images && images.length > 0) property.images = images;

//         const updatedProperty = await property.save();
//         res.json(updatedProperty);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
// export const assignProperty = async (req, res) => {
//     try {
//         const { subAdminId } = req.body;
        
//         const subAdmin = await User.findById(subAdminId);
//         if (!subAdmin || subAdmin.role !== 'subadmin') {
//             return res.status(400).json({ message: "Invalid Sub-Admin ID" });
//         }

//         const property = await Property.findByIdAndUpdate(
//             req.params.id,
//             { assignedTo: subAdminId },
//             { new: true }
//         ).populate('assignedTo', 'name');

//         if (!property) return res.status(404).json({ message: "Property not found" });

//         res.json({ message: `Property assigned to ${subAdmin.name}`, property });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
// import Property from '../models/Property.js';

// export const getProperties = async (req, res) => {
//   try {
//     const { keyword, city, category } = req.query;
//     let query = {};

//     // --- ROLE BASED VISIBILITY ---
    
//     // 1. PUBLIC USER / GUEST (Website Visitor)
//     if (!req.user || req.user.role === 'user') {
//         // ✅ Allow BOTH 'published' AND 'sold' properties
//         // Taki user dekh sake ki property bik gayi hai
//         query.status = { $in: ['published', 'sold'] };
//     } 
//     // 2. SUB-ADMIN
//     else if (req.user.role === 'subadmin') {
//         query.$or = [
//             { status: { $in: ['published', 'sold'] } }, // Inventory View
//             { createdBy: req.user._id } // Own Pending View
//         ];
//     }
//     // 3. SUPER-ADMIN (Sees everything automatically)

//     // --- SEARCH FILTERS ---
//     if (keyword) {
//       const keywordRegex = { $regex: keyword, $options: 'i' };
//       const searchConditions = [
//         { title: keywordRegex },
//         { description: keywordRegex },
//         { area: keywordRegex },
//         { city: keywordRegex }
//       ];
      
//       if (query.$or) {
//           query = { $and: [{ $or: query.$or }, { $or: searchConditions }] };
//       } else {
//           query.$or = searchConditions;
//       }
//     }

//     if (city) query.city = { $regex: city, $options: 'i' };
//     if (category && category !== 'all') query.category = category;

//     const properties = await Property.find(query)
//       .populate('createdBy', 'name email role') // ✅ Added By Info
//       .populate('sellerId', 'name companyName phone') // ✅ Seller Info
//       .populate('assignedTo', 'name')
//       .sort({ createdAt: -1 });

//     const formatted = properties.map(p => ({
//         id: p._id,
//         ...p._doc,
//         // Frontend helper fields
//         addedByName: p.createdBy ? p.createdBy.name : 'Unknown',
//         addedByRole: p.createdBy ? p.createdBy.role : 'unknown',
//         sellerName: p.sellerId ? p.sellerId.name : 'Not Assigned'
//     }));
    
//     res.json(formatted);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc    Create a property
// export const createProperty = async (req, res) => {
//   try {
//     const { location, sellerId, ...otherData } = req.body;
    
//     // Super Admin -> Published, Sub Admin -> Pending
//     const initialStatus = req.user.role === 'superadmin' ? 'published' : 'pending';
//     const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;

//     const property = new Property({
//       ...otherData,
//       sellerId: validSellerId,
//       location: {
//           lat: location?.lat || 0,
//           lng: location?.lng || 0,
//           address: location?.address || ''
//       },
//       createdBy: req.user._id,
//       status: initialStatus
//     });

//     const createdProperty = await property.save();
//     res.status(201).json(createdProperty);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // @desc    Update property
// export const updateProperty = async (req, res) => {
//     try {
//         const { 
//             title, description, city, area, category, price, buyingRate,
//             images, sellerId, location 
//         } = req.body;
        
//         const property = await Property.findById(req.params.id);
//         if (!property) return res.status(404).json({ message: "Property not found" });

//         if(title) property.title = title;
//         if(description) property.description = description;
//         if(city) property.city = city;
//         if(area) property.area = area;
//         if(category) property.category = category;
//         if(price) property.price = price;
//         if(buyingRate) property.buyingRate = buyingRate;
        
//         if(sellerId !== undefined) {
//              const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;
//              property.sellerId = validSellerId;
//         }

//         if (location) {
//             property.location = {
//                 lat: location.lat || property.location.lat,
//                 lng: location.lng || property.location.lng,
//                 address: location.address || property.location.address
//             };
//         }
        
//         if (images && images.length > 0) property.images = images;

//         const updatedProperty = await property.save();
//         res.json(updatedProperty);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // @desc    Update property status
// export const updatePropertyStatus = async (req, res) => {
//     try {
//         if(req.user.role !== 'superadmin') return res.status(403).json({ message: "Not authorized" });
//         const property = await Property.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Delete property
// export const deleteProperty = async (req, res) => {
//     try {
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({message: "Property not found"});
//         await property.deleteOne();
//         res.json({ message: 'Property removed' });
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Assign property
// export const assignProperty = async (req, res) => {
//     try {
//         const { subAdminId } = req.body;
//         const property = await Property.findByIdAndUpdate(req.params.id, { assignedTo: subAdminId }, { new: true });
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Get my properties
// export const getMyProperties = async (req, res) => {
//     try {
//         const properties = await Property.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
//         res.json(properties);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Toggle Favorite
// // @route   PUT /api/properties/:id/favorite
// export const toggleFavorite = async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);
//     const propertyId = req.params.id;

//     if (user.favorites.includes(propertyId)) {
//       user.favorites = user.favorites.filter(id => id.toString() !== propertyId);
//       await user.save();
//       res.json({ message: 'Removed from favorites', isFavorite: false });
//     } else {
//       user.favorites.push(propertyId);
//       await user.save();
//       res.json({ message: 'Added to favorites', isFavorite: true });
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
// import Property from '../models/Property.js';

// // @desc    Get properties (Strict Filtering)
// export const getProperties = async (req, res) => {
//   try {
//     const { keyword, city, category } = req.query;
//     let query = {};

//     // --- STRICT VISIBILITY LOGIC ---
    
//     // 1. PUBLIC USER
//     if (!req.user || req.user.role === 'user') {
//         query.status = { $in: ['published', 'sold'] };
//     } 
//     // 2. SUB-ADMIN (Only Assigned OR Own Pending)
//     else if (req.user.role === 'subadmin') {
//         query.$or = [
//             { assignedTo: req.user._id }, 
//             { createdBy: req.user._id }
//         ];
//     }
//     // 3. SUPER-ADMIN (Sees All)

//     if (keyword) {
//       const keywordRegex = { $regex: keyword, $options: 'i' };
//       const searchConditions = [
//         { title: keywordRegex }, { description: keywordRegex },
//         { area: keywordRegex }, { city: keywordRegex }
//       ];
      
//       if (query.$or) {
//           query = { $and: [{ $or: query.$or }, { $or: searchConditions }] };
//       } else {
//           query.$or = searchConditions;
//       }
//     }

//     if (city) query.city = { $regex: city, $options: 'i' };
//     if (category && category !== 'all') query.category = category;

//     const properties = await Property.find(query)
//       .populate('createdBy', 'name email role')
//       .populate('sellerId', 'name companyName phone')
//       .populate('assignedTo', 'name')
//       .sort({ createdAt: -1 });

//     const formatted = properties.map(p => ({
//         id: p._id,
//         ...p._doc,
//         addedByName: p.createdBy ? p.createdBy.name : 'Unknown',
//         sellerName: p.sellerId ? p.sellerId.name : 'Not Assigned'
//     }));
    
//     res.json(formatted);
//   } catch (error) { res.status(500).json({ message: error.message }); }
// };


// // @desc    Create Property
// export const createProperty = async (req, res) => {
//   try {
//     const { location, sellerId, ...otherData } = req.body;
    
//     const initialStatus = req.user.role === 'superadmin' ? 'published' : 'pending';
//     const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;

//     const property = new Property({
//       ...otherData,
//       sellerId: validSellerId,
//       location: {
//           lat: location?.lat || 0,
//           lng: location?.lng || 0,
//           address: location?.address || ''
//       },
//       createdBy: req.user._id,
//       assignedTo: req.user.role === 'subadmin' ? req.user._id : null,
//       status: initialStatus
//     });

//     const createdProperty = await property.save();
//     res.status(201).json(createdProperty);
//   } catch (error) { res.status(400).json({ message: error.message }); }
// };

// // @desc    Update Property (WITH LOCK LOGIC)
// export const updateProperty = async (req, res) => {
//     try {
//         const { title, description, city, area, category, price, buyingRate, images, sellerId, location, status } = req.body;
        
//         const property = await Property.findById(req.params.id);
//         if (!property) return res.status(404).json({ message: "Property not found" });

//         // --- PERMISSION LOGIC ---
        
//         // 1. SUB-ADMIN RESTRICTIONS
//         if (req.user.role === 'subadmin') {
//             // Cannot edit Approved/Published/Sold
//             if (['published', 'approved', 'sold'].includes(property.status)) {
//                 return res.status(403).json({ message: "Approved/Sold properties cannot be edited by Sub-Admin." });
//             }
//             // Can only edit their OWN pending properties
//             if (property.createdBy.toString() !== req.user._id.toString()) {
//                 return res.status(403).json({ message: "You can only edit your own pending properties." });
//             }
//         }

//         // 2. SUPER ADMIN Power (Can revert Sold -> Published)
//         if (req.user.role === 'superadmin') {
//             if (status) property.status = status;
//             property.isLocked = true; // Lock it after Super Admin touch
//         }

//         // --- UPDATE FIELDS ---
//         if(title) property.title = title;
//         if(description) property.description = description;
//         if(city) property.city = city;
//         if(area) property.area = area;
//         if(category) property.category = category;
//         if(price) property.price = price;
//         if(buyingRate) property.buyingRate = buyingRate;
        
//         if(sellerId !== undefined) {
//              const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;
//              property.sellerId = validSellerId;
//         }

//         if (location) {
//             property.location = {
//                 lat: location.lat || property.location.lat,
//                 lng: location.lng || property.location.lng,
//                 address: location.address || property.location.address
//             };
//         }
        
//         if (images && images.length > 0) property.images = images;

//         const updatedProperty = await property.save();
//         res.json(updatedProperty);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // @desc    Update Status
// export const updatePropertyStatus = async (req, res) => {
//     try {
//         if(req.user.role !== 'superadmin') return res.status(403).json({ message: "Not authorized" });
        
//         const property = await Property.findByIdAndUpdate(req.params.id, { 
//             status: req.body.status,
//             isLocked: true // Lock on approval/rejection
//         }, { new: true });
        
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };



// // @desc    Assign Property (Restricted if Sold)
// export const deleteProperty = async (req, res) => {
//     try {
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({message: "Property not found"});
        
//         // Only Super Admin can delete published/sold properties
//         if (req.user.role !== 'superadmin') {
//              if (property.status === 'published' || property.status === 'sold') {
//                 return res.status(403).json({ message: "Cannot delete live/sold property." });
//              }
//         }
//         await property.deleteOne();
//         res.json({ message: 'Property removed' });
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Assign Property (Restricted if Sold)
// export const assignProperty = async (req, res) => {
//     try {
//         const { subAdminId } = req.body;
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({ message: "Property not found" });

//         // 🔥 Check if Property is Sold
//         if (property.status === 'sold') {
//             return res.status(400).json({ message: "Cannot assign a SOLD property." });
//         }

//         property.assignedTo = subAdminId;
//         await property.save();
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Get my properties (Sub-Admin sees only what's assigned/owned)
// export const getMyProperties = async (req, res) => {
//     try {
//         let query = {};
//         if (req.user.role === 'subadmin') {
//             query.$or = [
//                 { assignedTo: req.user._id },
//                 { createdBy: req.user._id }
//             ];
//         }
        
//         const properties = await Property.find(query).sort({ createdAt: -1 });
//         res.json(properties);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };
// import Property from '../models/Property.js';
// import User from '../models/User.js';

// // @desc    Get properties (Strict Filtering)
// // export const getProperties = async (req, res) => {
// //   try {
// //     const { keyword, city, category } = req.query;
// //     let query = {};

// //     // --- VISIBILITY LOGIC START ---

// //     // 1. PUBLIC / UNAUTHENTICATED USER (Website Visitors)
// //     if (!req.user || req.user.role === 'user') {
// //         query.status = { $in: ['published', 'sold'] };
// //     } 
// //     // 2. SUB-ADMIN (See All Published + Own Pending + Assigned)
// //     else if (req.user.role === 'subadmin') {
// //         query.$or = [
// //             { status: { $in: ['published', 'sold'] } }, // ✅ सभी Published/Sold दिखेंगी (चाहे किसी की भी हो)
// //             { createdBy: req.user._id },                // ✅ अपनी खुद की Pending/Rejected दिखेंगी
// //             { assignedTo: req.user._id }                // ✅ खुद को Assigned दिखेंगी
// //         ];
// //     }
// //     // 3. SUPER-ADMIN (See Everything - No Filter needed on base query)

// //     // --- VISIBILITY LOGIC END ---

// //     // Searching Filters
// //     if (keyword) {
// //       const keywordRegex = { $regex: keyword, $options: 'i' };
// //       const searchConditions = [
// //         { title: keywordRegex }, { description: keywordRegex },
// //         { area: keywordRegex }, { city: keywordRegex }
// //       ];
      
// //       // Merge search with visibility logic
// //       if (query.$or) {
// //           query = { $and: [{ $or: query.$or }, { $or: searchConditions }] };
// //       } else {
// //           query.$or = searchConditions;
// //       }
// //     }

// //     if (city) query.city = { $regex: city, $options: 'i' };
// //     if (category && category !== 'all') query.category = category;

// //     const properties = await Property.find(query)
// //       .populate('createdBy', 'name email role')
// //       .populate('sellerId', 'name companyName phone')
// //       .populate('assignedTo', 'name')
// //       .sort({ createdAt: -1 });

// //     // Format for Frontend
// //     const formatted = properties.map(p => ({
// //         id: p._id,
// //         ...p._doc,
// //         addedByName: p.createdBy ? p.createdBy.name : 'Unknown',
// //         sellerName: p.sellerId ? p.sellerId.name : 'Not Assigned',
// //         // Helper flag for frontend permissions
// //         isMine: req.user ? p.createdBy?._id.toString() === req.user._id.toString() : false
// //     }));
    
// //     res.json(formatted);
// //   } catch (error) { res.status(500).json({ message: error.message }); }
// // };

// export const getProperties = async (req, res) => {
//   try {
//     const { keyword, city, category } = req.query;
//     let query = {};

//     // --- VISIBILITY LOGIC YAHAN FIX KIYA GAYA HAI ---

//     // 1. PUBLIC / UNAUTHENTICATED USER (Website Visitors)
//     if (!req.user) {
//         query.status = { $in: ['published', 'sold'] };
//     } 
//     // 2. SUB-ADMIN (Saari Published + Apni Pending/Assigned)
//     else if (req.user.role === 'subadmin') {
//         query.$or = [
//             { status: { $in: ['published', 'sold'] } }, // ✅ Sabhi Published/Sold dikhengi
//             { createdBy: req.user._id },                // ✅ Apni khud ki banayi hui (pending, etc.)
//             { assignedTo: req.user._id }                // ✅ Khud ko Assigned dikhengi
//         ];
//     }
//     // 3. SUPER-ADMIN (Sab kuch dekhega - koi extra filter nahi)
//     // Is case mein `query` object khaali rahega, jo sab kuch fetch karega.

//     // --- VISIBILITY LOGIC END ---

//     // Baaki ka search filter logic waisa hi rahega
//     if (keyword) {
//       const keywordRegex = { $regex: keyword, $options: 'i' };
//       const searchConditions = [ { title: keywordRegex }, { description: keywordRegex }, { area: keywordRegex }, { city: keywordRegex }];
//       if (query.$or) {
//           query = { $and: [{ $or: query.$or }, { $or: searchConditions }] };
//       } else {
//           query.$or = searchConditions;
//       }
//     }

//     if (city) query.city = { $regex: city, $options: 'i' };
//     if (category && category !== 'all') query.category = category;

//     const properties = await Property.find(query)
//       .populate('createdBy', 'name email role')
//       .populate('sellerId', 'name companyName phone image') // Seller ki image bhi populate karein
//       .populate('assignedTo', 'name')
//       .sort({ createdAt: -1 });

//     const formatted = properties.map(p => ({
//         id: p._id,
//         ...p._doc,
//         addedByName: p.createdBy ? p.createdBy.name : 'Unknown',
//         isMine: req.user ? p.createdBy?._id.toString() === req.user._id.toString() : false
//     }));
    
//     res.json(formatted);
//   } catch (error) { res.status(500).json({ message: error.message }); }
// };




// // @desc    Create Property
// // export const createProperty = async (req, res) => {
// //   try {
// //     const { location, sellerId, ...otherData } = req.body;
    
// //     const initialStatus = req.user.role === 'superadmin' ? 'published' : 'pending';
// //     const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;

// //     const property = new Property({
// //       ...otherData,
// //       sellerId: validSellerId,
// //       location: {
// //           lat: location?.lat || 0,
// //           lng: location?.lng || 0,
// //           address: location?.address || ''
// //       },
// //       createdBy: req.user._id,
// //       assignedTo: req.user.role === 'subadmin' ? req.user._id : null,
// //       status: initialStatus
// //     });

// //     const createdProperty = await property.save();
// //     res.status(201).json(createdProperty);
// //   } catch (error) { res.status(400).json({ message: error.message }); }
// // };

// export const createProperty = async (req, res) => {
//   try {
//     // Receive new fields from req.body
//     const { location, sellerId, images, ...otherData } = req.body;

//     const initialStatus = req.user.role === 'superadmin' ? 'published' : 'pending';
//     const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;

//     const property = new Property({
//       ...otherData,
//       sellerId: validSellerId,
//       location: {
//           lat: location?.lat || 0,
//           lng: location?.lng || 0,
//           address: location?.address || ''
//       },
//       // Handle multiple images
//       images: images || [], // Expecting an array of image URLs
//       createdBy: req.user._id,
//       assignedTo: req.user.role === 'subadmin' ? req.user._id : null,
//       status: initialStatus
//     });

//     const createdProperty = await property.save();
//     res.status(201).json(createdProperty);
//   } catch (error) { res.status(400).json({ message: error.message }); }
// };



// // @desc    Update Property (WITH LOCK LOGIC & RESTRICTIONS)
// // export const updateProperty = async (req, res) => {
// //     try {
// //         const { title, description, city, area, category, price, buyingRate, images, sellerId, location, status } = req.body;
        
// //         const property = await Property.findById(req.params.id);
// //         if (!property) return res.status(404).json({ message: "Property not found" });

// //         // --- 1. PERMISSION CHECK ---
        
// //         // A. SUPER ADMIN: Full Access (Can edit Sold, Can revert Status, Can edit Anyone's property)
// //         if (req.user.role === 'superadmin') {
// //             // Super Admin can manually change status via Edit Form
// //             if (status) {
// //                 property.status = status;
// //                 // If reverting from Sold to Published/Pending, unlock it (optional logic, but good for safety)
// //                 if (status !== 'sold') property.isLocked = false; 
// //             }
// //         } 
        
// //         // B. SUB ADMIN: Restricted Access
// //         else if (req.user.role === 'subadmin') {
// //             // Check 1: Must be Creator
// //             if (property.createdBy.toString() !== req.user._id.toString()) {
// //                 return res.status(403).json({ message: "Access Denied: You can only edit properties created by you." });
// //             }
// //             // Check 2: Cannot edit if SOLD (Only Super Admin can revert Sold items)
// //             if (property.status === 'sold') {
// //                 return res.status(403).json({ message: "This property is SOLD and locked. Contact Super Admin to revert." });
// //             }
// //             // Note: We allow Sub Admin to edit 'Published' properties to fix typos, unless you want to lock those too.
// //         } 
        
// //         // C. OTHERS
// //         else {
// //             return res.status(403).json({ message: "Not authorized" });
// //         }

// //         // --- 2. UPDATE FIELDS ---
// //         if(title) property.title = title;
// //         if(description) property.description = description;
// //         if(city) property.city = city;
// //         if(area) property.area = area;
// //         if(category) property.category = category;
// //         if(price) property.price = price;
// //         if(buyingRate) property.buyingRate = buyingRate;
        
// //         // Update Seller
// //         if(sellerId !== undefined) {
// //              const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;
// //              property.sellerId = validSellerId;
// //         }

// //         // Update Location
// //         if (location) {
// //             property.location = {
// //                 lat: location.lat || property.location.lat,
// //                 lng: location.lng || property.location.lng,
// //                 address: location.address || property.location.address
// //             };
// //         }
        
// //         // Update Images
// //         if (images && images.length > 0) property.images = images;

// //         const updatedProperty = await property.save();
// //         res.json(updatedProperty);
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };


// export const updateProperty = async (req, res) => {
//     try {
//         // Add new fields to destructuring
//         const { title, description, city, area, constructionStatus, size, budget, buyingRate, images, sellerId, location, status } = req.body;

//         const property = await Property.findById(req.params.id);
//         if (!property) return res.status(404).json({ message: "Property not found" });

//         // --- PERMISSION CHECK (No change here) ---
//         if (req.user.role === 'superadmin') {
//             if (status) property.status = status;
//             if (status !== 'sold') property.isLocked = false;
//         } else if (req.user.role === 'subadmin') {
//             if (property.createdBy.toString() !== req.user._id.toString()) {
//                 return res.status(403).json({ message: "Access Denied: You can only edit properties created by you." });
//             }
//             if (property.status === 'sold') {
//                 return res.status(403).json({ message: "This property is SOLD and locked." });
//             }
//         } else {
//             return res.status(403).json({ message: "Not authorized" });
//         }

//         // --- UPDATE FIELDS (With new fields) ---
//         if(title) property.title = title;
//         if(description) property.description = description;
//         if(city) property.city = city;
//         if(area) property.area = area;
//         if(constructionStatus) property.constructionStatus = constructionStatus;
//         if(size) property.size = size;
//         if(budget) property.budget = budget; // Use 'budget'
//         if(buyingRate) property.buyingRate = buyingRate;
//         if(sellerId !== undefined) {
//              const validSellerId = (sellerId && sellerId !== "" && sellerId !== "null") ? sellerId : null;
//              property.sellerId = validSellerId;
//         }
//         if (location) {
//             property.location = {
//                 lat: location.lat || property.location.lat,
//                 lng: location.lng || property.location.lng,
//                 address: location.address || property.location.address
//             };
//         }
//         // Update images (ensure it's an array)
//         if (images && Array.isArray(images)) property.images = images;

//         const updatedProperty = await property.save();
//         res.json(updatedProperty);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


// // @desc    Update Status
// export const updatePropertyStatus = async (req, res) => {
//     try {
//         if(req.user.role !== 'superadmin') return res.status(403).json({ message: "Not authorized" });
//         const property = await Property.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };


// // @desc    Delete Property
// export const deleteProperty = async (req, res) => {
//     try {
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({message: "Property not found"});
        
//         if (req.user.role !== 'superadmin') {
//              // Sub Admin can only delete their own PENDING properties
//              if (property.createdBy.toString() !== req.user._id.toString()) {
//                  return res.status(403).json({ message: "Not authorized to delete this property." });
//              }
//              if (property.status === 'published' || property.status === 'sold') {
//                 return res.status(403).json({ message: "Cannot delete live/sold property." });
//              }
//         }
//         await property.deleteOne();
//         res.json({ message: 'Property removed' });
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Assign Property (Restricted if Sold)
// export const assignProperty = async (req, res) => {
//     try {
//         const { subAdminId } = req.body;
//         const property = await Property.findById(req.params.id);
//         if(!property) return res.status(404).json({ message: "Property not found" });

//         // 🔥 Check if Property is Sold
//         if (property.status === 'sold') {
//             return res.status(400).json({ message: "Cannot assign a SOLD property." });
//         }

//         property.assignedTo = subAdminId;
//         await property.save();
//         res.json(property);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

// // @desc    Get my properties (Sub-Admin sees only what's assigned/owned)
// export const getMyProperties = async (req, res) => {
//     try {
//         const properties = await Property.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
//         res.json(properties);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };

import Property from '../models/Property.js';
import User from '../models/User.js';
import axios from 'axios';
import mongoose from 'mongoose'; 
// --- Geo Location Helper ---
const getGeoLocation = async (area, city) => {
    const queries = [`${area}, ${city}`, city];
    for (const query of queries) {
        if (!query || query.trim().length < 3) continue;
        try {
            const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
            const response = await axios.get(url, { headers: { 'User-Agent': 'RealEstateApp/1.0' }, timeout: 7000 });
            const data = response.data;
            if (data && data.length > 0) {
                return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon), address: data[0].display_name };
            }
        } catch (error) { console.error(`❌ Geo Error:`, error.message); }
    }
    return { lat: 0, lng: 0, address: `${area}, ${city}` };
};

// --- ✅ FIX: Helper to convert UI status to DB status ---
const getDbStatus = (status) => {
    // यहाँ 'published' को भी allow करना ज़रूरी है जो frontend भेज रहा है
    if (status === 'published' || status === 'approved' || status === 'publish') return 'published';
    if (status === 'rejected') return 'rejected';
    if (status === 'sold') return 'sold';
    return 'pending';
};

// @desc Get properties
export const getProperties = async (req, res) => {
    try {
        console.log("------------------------------------------------");
        console.log("⚡ FETCHING PROPERTIES...");

        // 1. Check User
        if (!req.user) {
            console.log("❌ No User Logged In. Showing Published only.");
            const publicProps = await Property.find({ status: 'published' }).sort({ createdAt: -1 });
            return res.status(200).json(publicProps);
        }

        // 2. User Details Log
        console.log("👤 User ID:", req.user._id);
        console.log("👤 User Role:", req.user.role);

        const userId = req.user._id;
        // Role को छोटा (lowercase) करें ताकि 'Subadmin' और 'subadmin' का लफड़ा न रहे
        const userRole = req.user.role ? req.user.role.toLowerCase().trim() : 'guest';

        let query = {};

        // 3. Query Logic
        if (userRole === 'superadmin') {
            query = {}; // सब कुछ दिखाओ
        } 
        else if (userRole === 'subadmin') {
            // यहाँ हम ID को सीधे check करेंगे
            query = {
                $or: [
                    { createdBy: userId },  // जो मैंने बनाई (Pending/Approved)
                    { status: 'published' }, // जो दुनिया को दिख रही है
                    { status: 'sold' }       // जो बिक गई
                ]
            };
        } 
        else {
            query = { status: 'published' };
        }

        console.log("🔍 Database Query:", JSON.stringify(query));

        // 4. Database Fetch
        const properties = await Property.find(query)
            .populate('createdBy', 'name role email')
            .populate('sellerId', 'name companyName phone')
            .sort({ createdAt: -1 });

        console.log(`✅ Total Properties Found: ${properties.length}`);
        
        // चेक करो कि नई वाली प्रॉपर्टी मिली या नहीं
        const myPending = properties.find(p => p.status === 'pending');
        if(myPending) {
            console.log("🎉 SUCCESS: Pending Property Found in List ->", myPending.title);
        } else {
            console.log("⚠️ WARNING: Pending Property NOT found in final list.");
        }
        console.log("------------------------------------------------");

        res.status(200).json(properties);

    } catch (error) {
        console.error("❌ ERROR in getProperties:", error);
        res.status(500).json({ message: "Server Error" });
    }
};



// @desc Create Property
export const createProperty = async (req, res) => {
  try {
    const { city, area, sellerId, budget, ...otherData } = req.body;
    
    // Subadmin created -> Pending, Superadmin created -> Published
    const initialStatus = req.user.role === 'superadmin' ? 'published' : 'pending';
    
    const geoData = await getGeoLocation(area, city); 

    const property = new Property({
      ...otherData,
      city, area, budget,
      originalBudget: budget, // Start with same budget
      buyingRate: req.body.buyingRate || 0,
      sellerId: (sellerId && sellerId !== "null") ? sellerId : null,
      location: geoData,
      createdBy: req.user._id,
      status: initialStatus
    });

    await property.save();
    res.status(201).json(property);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

// @desc Update Property (Edit Form)
export const updateProperty = async (req, res) => {
    try {
        // ✅ SECURITY CHECK: Only Superadmin can edit
        if (req.user.role !== 'superadmin') {
            return res.status(403).json({ message: "Access Denied: Only Super Admin can edit properties after creation." });
        }

        const { city, area, status, ...rest } = req.body;
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: "Not Found" });

        // Update fields
        Object.assign(property, rest);
        
        // Update Location if needed
        if ((city && city !== property.city) || (area && area !== property.area)) {
            const newCity = city || property.city;
            const newArea = area || property.area;
            const geoData = await getGeoLocation(newArea, newCity);
            property.city = newCity;
            property.area = newArea;
            property.location = geoData;
        }

        // Handle Status Change
        if (status) {
            property.status = status;
            property.isLocked = status === 'sold';
        }

        await property.save();
        res.json(property);
    } catch (error) { res.status(500).json({ message: error.message }); }
};


// @desc Update Status (Approve/Reject Button)
export const updatePropertyStatus = async (req, res) => {
    try {
        const { status } = req.body;
        
        // ✅ Only Superadmin can change status (except unlocking sold items logic handled elsewhere)
        if (req.user.role !== 'superadmin') {
             return res.status(403).json({message: "Not authorized to change status."});
        }

        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: "Property not found" });

        property.status = status;
        property.isLocked = status === 'sold';
        
        await property.save();
        res.json(property);
    } catch (error) { res.status(500).json({ message: error.message }); }
};


// @desc Delete Property
export const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if(!property) return res.status(404).json({message: "Not found"});
        
        // ✅ Only Superadmin can delete
        if (req.user.role === 'superadmin') {
            await property.deleteOne();
            res.json({ message: 'Removed' });
        } else {
            // Subadmin can strictly NOT delete anything once added
            return res.status(403).json({ message: "Not authorized to delete. Contact Super Admin." });
        }
    } catch (e) { res.status(500).json({msg:e.message}) }
};


// @desc Assign Property
export const assignProperty = async (req, res) => {
    try {
        const { subAdminId } = req.body;
        const property = await Property.findById(req.params.id);
        if(!property) return res.status(404).json({ message: "Property not found" });

        if (property.status === 'sold') {
            return res.status(400).json({ message: "Cannot assign a SOLD property." });
        }

        property.assignedTo = subAdminId;
        await property.save();
        res.json(property);
    } catch (error) { res.status(500).json({ message: error.message }); }
};

export const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
        res.json(properties);
    } catch (error) { res.status(500).json({ message: error.message }); }
};