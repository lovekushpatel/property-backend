// import Enquiry from '../models/Enquiry.js';

// // @desc    Get all enquiries
// // @route   GET /api/enquiries
// export const getEnquiries = async (req, res) => {
//   try {
//     const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    
//     // 🔥 FIX: Map _id to id
//     const formattedEnquiries = enquiries.map(enq => ({
//         id: enq._id,
//         ...enq._doc
//     }));

//     res.json(formattedEnquiries);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc    Submit new enquiry
// // @route   POST /api/enquiries
// export const createEnquiry = async (req, res) => {
//   try {
//     const enquiry = await Enquiry.create({
//         ...req.body,
//         userId: req.user ? req.user._id : null // Save user ID if logged in
//     });
//     res.status(201).json(enquiry);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // @desc    Resolve enquiry
// // @route   PATCH /api/enquiries/:id
// export const resolveEnquiry = async (req, res) => {
//     try {
//         // Check if ID is valid
//         if (!req.params.id || req.params.id === 'undefined') {
//             return res.status(400).json({ message: "Invalid ID provided" });
//         }

//         const enquiry = await Enquiry.findById(req.params.id);
//         if(!enquiry) return res.status(404).json({message: 'Not found'});
        
//         enquiry.status = 'resolved';
//         await enquiry.save();
        
//         // Return formatted response
//         res.json({ id: enquiry._id, ...enquiry._doc });
//     } catch (error) {
//         res.status(500).json({message: error.message});
//     }
// }

// import Enquiry from '../models/Enquiry.js';

// // @desc    Get all enquiries
// // @route   GET /api/enquiries
// export const getEnquiries = async (req, res) => {
//   try {
//     const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    
//     // Frontend ke liye thoda clean karke bhejte hain
//     const formatted = enquiries.map(enq => ({
//         id: enq._id,
//         ...enq._doc,
//         // Backup ke liye: Agar frontend purane naam dhund raha ho
//         userName: enq.name, 
//         userPhone: enq.phone
//     }));

//     res.json(formatted);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc    Submit new enquiry (Public or User)
// // @route   POST /api/enquiries
// export const createEnquiry = async (req, res) => {
//   try {
//     const enquiry = await Enquiry.create({
//         ...req.body,
//         userId: req.user ? req.user._id : null
//     });
//     res.status(201).json(enquiry);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // @desc    Resolve enquiry (Update Status)
// // @route   PATCH /api/enquiries/:id
// export const resolveEnquiry = async (req, res) => {
//     try {
//         const { id } = req.params;
        
//         // Validation for invalid ID
//         if (!id || id === 'undefined') {
//             return res.status(400).json({ message: "Invalid Enquiry ID" });
//         }

//         const enquiry = await Enquiry.findById(id);
//         if(!enquiry) return res.status(404).json({message: 'Enquiry not found'});
        
//         // Update status
//         if (req.body.status) {
//             enquiry.status = req.body.status;
//         }

//         await enquiry.save();
        
//         res.json({ 
//             id: enquiry._id, 
//             ...enquiry._doc 
//         });
//     } catch (error) {
//         console.error("Resolve Error:", error);
//         res.status(500).json({message: error.message});
//     }
// }

import Enquiry from '../models/Enquiry.js';

// @desc    Get all enquiries
// @route   GET /api/enquiries
export const getEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find()
            .populate('propertyId', 'title city area')
            .sort({ createdAt: -1 });

        res.json(enquiries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new enquiry (Used by public website/app)
// @route   POST /api/enquiries
export const createEnquiry = async (req, res) => {
    // Note: userId will be null if coming from a public unauthenticated form
    const { userId, userName, userPhone, userEmail, propertyId, propertyTitle, message } = req.body;
    
    // Basic validation
    if (!userName || !userPhone) {
        return res.status(400).json({ message: "Name and Phone are required." });
    }

    try {
        const enquiry = await Enquiry.create({
            userId: userId || null,
            userName,
            userPhone,
            userEmail,
            propertyId: propertyId || null,
            propertyTitle: propertyTitle || 'General Enquiry',
            message,
            status: 'open'
        });
        
        // Send notification to admin (optional)
        
        res.status(201).json(enquiry);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update enquiry status (Used when converting to lead)
// @route   PATCH /api/enquiries/:id
export const updateEnquiryStatus = async (req, res) => {
    const { status } = req.body; // Expecting 'resolved' or 'rejected'
    try {
        const enquiry = await Enquiry.findById(req.params.id);
        if (!enquiry) return res.status(404).json({ message: "Enquiry not found" });

        enquiry.status = status;
        if (status === 'resolved') {
            enquiry.convertedToLead = true;
        }

        await enquiry.save();
        res.json(enquiry);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};