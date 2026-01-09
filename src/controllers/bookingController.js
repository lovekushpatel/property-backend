// import Booking from '../models/Booking.js';
// import Lead from '../models/Lead.js'; 
// import axios from 'axios';

// export const getBookings = async (req, res) => {
//     try {
//         const bookings = await Booking.find()
//             .populate('propertyId', 'title city area')
//             .populate('userId', 'name phone email') // ✅ User ka phone/email bhi layenge
//             .sort({ createdAt: -1 });
        
//         res.json(bookings);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };


// export const createBooking = async (req, res) => {
//     try {
//         const { propertyId, date } = req.body;
//         const userId = req.user._id;

//         const existingBooking = await Booking.findOne({
//             userId,
//             propertyId,
//             status: { $in: ['pending', 'confirmed'] }
//         });

//         if (existingBooking) {
//             return res.status(400).json({ message: 'Active booking already exists.' });
//         }

//         const booking = await Booking.create({
//             ...req.body,
//             userId,
//             userName: req.user.name
//         });
        
//         res.status(201).json(booking);
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };

// // ✅ MAIN UPDATE HERE
// export const updateBookingStatus = async (req, res) => {
//     try {
//         const { status, assignedTo } = req.body; // Frontend se assignedTo aayega
//         const bookingId = req.params.id;

//         const booking = await Booking.findById(bookingId);
//         if (!booking) return res.status(404).json({ message: "Booking not found" });

//         // Update Booking
//         booking.status = status;
//         await booking.save();

//         // 🔥 Logic: Confirmed = Create Lead & Assign
//         if (status === 'confirmed') {
//             const existingLead = await Lead.findOne({ userId: booking.userId, propertyId: booking.propertyId });
            
//             if (!existingLead) {
//                 // Check if assignedTo is provided
//                 if (!assignedTo) {
//                     return res.status(400).json({ message: "Please select a Sub-Admin to assign the lead." });
//                 }

//                 await Lead.create({
//                     userId: booking.userId,
//                     userName: booking.userName,
//                     userPhone: booking.phone || "Not Provided", 
//                     propertyId: booking.propertyId,
//                     propertyTitle: req.body.propertyTitle || "Site Visit Booking",
//                     status: 'open',
//                     assignedTo: assignedTo, // ✅ Super Admin ne jisko choose kiya
//                     comments: [{
//                         text: "Lead created from Booking approval.",
//                         updatedBy: req.user._id
//                     }]
//                 });
//             }
//         }

//         res.json(booking);
//     } catch (error) { res.status(500).json({ message: error.message }); }
// };


import Booking from '../models/Booking.js';
import Lead from '../models/Lead.js'; 
import User from '../models/User.js'; // User model import karein

// @desc Get All Bookings
export const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('propertyId', 'title city area')
            .populate('userId', 'name phone email') // ✅ User ka phone/email bhi layenge
            .sort({ createdAt: -1 });
        
        res.json(bookings);
    } catch (error) { res.status(500).json({ message: error.message }); }
};

// @desc Create Booking (Enquiry)
export const createBooking = async (req, res) => {
    try {
        const { propertyId, date, time } = req.body;
        const userId = req.user._id;

        // Check active booking
        const existingBooking = await Booking.findOne({
            userId, propertyId, status: { $in: ['pending', 'confirmed'] }
        });

        if (existingBooking) return res.status(400).json({ message: 'Active booking already exists.' });

        let booking = await Booking.create({
            ...req.body,
            userId,
            userName: req.user.name 
        });

        // ✅ IMPORTANT: Response bhejne se pehle User Data Populate karein
        booking = await booking.populate('userId', 'name phone email');
        booking = await booking.populate('propertyId', 'title city area');

        res.status(201).json(booking);
    } catch (error) { res.status(400).json({ message: error.message }); }
};

// @desc Approve Booking -> Create Lead
export const updateBookingStatus = async (req, res) => {
    try {
        const { status, assignedTo } = req.body; // assignedTo will be an Array
        const bookingId = req.params.id;

        const booking = await Booking.findById(bookingId).populate('userId');
        if (!booking) return res.status(404).json({ message: "Booking not found" });

        booking.status = status;
        await booking.save();

        if (status === 'confirmed') {
            const existingLead = await Lead.findOne({ userId: booking.userId._id, propertyId: booking.propertyId });
            
            if (!existingLead) {
                // Check if assignedTo exists and is not empty
                if (!assignedTo || assignedTo.length === 0) {
                    return res.status(400).json({ message: "Select at least one Sub-Admin." });
                }

                await Lead.create({
                    userId: booking.userId._id,
                    userName: booking.userId.name || booking.userName,
                    userPhone: booking.userId?.phone || "Not Provided", 
                    propertyId: booking.propertyId,
                    propertyTitle: req.body.propertyTitle || "Site Visit",
                    status: 'open',
                    // ✅ Store Array
                    assignedTo: Array.isArray(assignedTo) ? assignedTo : [assignedTo], 
                    notes: `📅 VISIT: ${new Date(booking.date).toLocaleDateString()} @ ${booking.time}`, 
                    comments: [{ text: "Booking Approved.", updatedBy: req.user._id }]
                });
            }
        }
        res.json(booking);
    } catch (error) { res.status(500).json({ message: error.message }); }
};