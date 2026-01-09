// import Lead from '../models/Lead.js';
// import Property from '../models/Property.js';

// // @desc    Get leads
// export const getLeads = async (req, res) => {
//     try {
//         let query = {};
//         if (req.user.role === 'subadmin') query = { assignedTo: req.user._id };
//         const leads = await Lead.find(query).populate('userId assignedTo propertyId lastUpdatedBy').sort({updatedAt:-1});
//         res.json(leads);
//     } catch(e) { res.status(500).json({message:e.message})}
// };

// // @desc    Update Lead Status & Logic
// export const updateLead = async (req, res) => {
//     try {
//         const { status, notes, assignedTo } = req.body;
//         const lead = await Lead.findById(req.params.id);
        
//         if(!lead) return res.status(404).json({message: 'Lead not found'});

//         // Only SuperAdmin can re-assign
//         if(req.user.role === 'superadmin' && assignedTo) lead.assignedTo = assignedTo;

//         if(status) {
//             lead.status = status;
            
//             // ✅ AUTOMATION: If Lead Closed (Deal Done) -> Mark Property SOLD
//             if (status === 'closed' && lead.propertyId) {
//                 console.log(`Lead Closed. Marking Property ${lead.propertyId} as SOLD.`);
                
//                 await Property.findByIdAndUpdate(lead.propertyId, { 
//                     status: 'sold',
//                     isLocked: true // Lock property
//                 });
//             }
//         }
        
//         if(notes) lead.notes = notes; 
//         lead.lastUpdatedBy = req.user._id; 

//         await lead.save();
//         res.json(lead);
//     } catch (error) { res.status(400).json({ message: error.message }); }
// };

// // @desc    Create Lead (Manual or from Enquiry)
// export const createLead = async (req, res) => {
//   try {
//     // Super Admin ko user aur assignedTo dono set karne ka access
//     const { userId, userName, userPhone, propertyTitle, notes, propertyId, assignedTo } = req.body;

//     // AssignedTo agar SuperAdmin ne set nahi kiya aur user SubAdmin hai, to khud ko assign karein
//     const finalAssignedTo = assignedTo 
//         ? assignedTo 
//         : (req.user && req.user.role === 'subadmin' ? req.user._id : null);

//     const lead = await Lead.create({
//         userId: userId || null, 
//         userName, 
//         userPhone, 
//         propertyId: propertyId || null,
//         propertyTitle: propertyTitle || 'General Lead', 
//         status: 'open', 
//         notes: notes || '', 
//         assignedTo: finalAssignedTo
//     });
//     res.status(201).json(lead);
//   } catch (error) { res.status(400).json({ message: error.message }); }
// };

import Lead from '../models/Lead.js';
import Property from '../models/Property.js';

// @desc Get leads
export const getLeads = async (req, res) => {
    try {
        let query = {};
        
        // ✅ Logic Update: Check if Subadmin ID exists inside the assignedTo Array
        if (req.user.role === 'subadmin') {
            query = { assignedTo: { $in: [req.user._id] } };
        }
        
        const leads = await Lead.find(query)
            .populate('userId', 'name phone email')
            .populate('assignedTo', 'name') // Populate all assigned admins
            .populate('propertyId', 'title city area status')
            .populate('comments.updatedBy', 'name role')
            .sort({updatedAt:-1});
            
        res.json(leads);
    } catch(e) { res.status(500).json({message:e.message})}
};

// @desc Update Lead
export const updateLead = async (req, res) => {
    try {
        const { status, comment, assignedTo } = req.body; // assignedTo ek array hoga
        const lead = await Lead.findById(req.params.id);
        
        if(!lead) return res.status(404).json({message: 'Lead not found'});

        // ✅ RE-ASSIGNMENT (Super Admin can send multiple IDs)
        if (assignedTo && req.user.role === 'superadmin') {
            // Frontend should send an array of IDs like ["id1", "id2"]
            lead.assignedTo = assignedTo; 
            lead.comments.push({
                text: `⚠️ Lead Re-assigned/Shared updated by Super Admin.`,
                updatedBy: req.user._id
            });
        }

        // Subadmin validation (Check if user is IN the array)
        if(req.user.role === 'subadmin') {
            const isAssigned = lead.assignedTo.some(id => id.toString() === req.user._id.toString());
            if(!isAssigned) return res.status(403).json({message: "Not authorized"});
        }

        // Status Update
        if(status) {
            lead.status = status;
            if (status === 'closed' && lead.propertyId) {
                await Property.findByIdAndUpdate(lead.propertyId, { status: 'sold', isLocked: true });
            }
        }
        
        // Add Comment
        if(comment) {
            lead.comments.push({
                text: comment,
                updatedBy: req.user._id,
                createdAt: new Date()
            });
        }

        lead.lastUpdatedBy = req.user._id; 
        await lead.save();
        res.json(lead);
    } catch (error) { res.status(400).json({ message: error.message }); }
};

// Create Lead (Manual)
export const createLead = async (req, res) => {
  try {
    const { userId, userName, userPhone, propertyTitle, notes, propertyId, assignedTo } = req.body;
    
    // assignedTo can be a single ID or Array. Make sure it's an Array.
    let finalAssignedTo = [];
    if (assignedTo) {
        finalAssignedTo = Array.isArray(assignedTo) ? assignedTo : [assignedTo];
    } else if (req.user.role === 'subadmin') {
        finalAssignedTo = [req.user._id];
    }

    const lead = await Lead.create({
        userId: userId || null, 
        userName, 
        userPhone, 
        propertyId: propertyId || null,
        propertyTitle: propertyTitle || 'General Lead', 
        status: 'open', 
        assignedTo: finalAssignedTo,
        comments: notes ? [{ text: notes, updatedBy: req.user._id }] : []
    });
    res.status(201).json(lead);
  } catch (error) { res.status(400).json({ message: error.message }); }
};