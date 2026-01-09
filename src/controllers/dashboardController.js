import Property from '../models/Property.js';
import User from '../models/User.js';
import Lead from '../models/Lead.js'; // Ensure you have this model

// @desc    Get Dashboard Stats
// @route   GET /api/dashboard/stats
export const getDashboardStats = async (req, res) => {
    try {
        const { role, _id } = req.user;
        let stats = {};
        let recentLeads = [];

        if (role === 'superadmin') {
            // ✅ SUPER ADMIN: Sees Everything
            const totalUsers = await User.countDocuments({ role: 'user' });
            const totalProperties = await Property.countDocuments();
            const totalLeads = await Lead.countDocuments();
            
            // Dummy revenue calculation (replace with real logic)
            const revenue = 50000; 
            
            // Pending approvals (Properties with status 'pending')
            const pendingApprovals = await Property.countDocuments({ status: 'pending' });

            stats = {
                totalUsers,
                totalProperties,
                totalLeads,
                totalRevenue: revenue,
                pendingApprovals,
                conversionRate: 12.5 // Mock data
            };

            recentLeads = await Lead.find().sort({ createdAt: -1 }).limit(5).populate('propertyId', 'title');

        } else if (role === 'subadmin') {
            // ✅ SUB ADMIN: Sees ONLY Assigned Data (Strict Mode)
            
            // 1. Find Properties assigned to this SubAdmin
            const myProperties = await Property.find({ assignedTo: _id }).select('_id');
            const myPropertyIds = myProperties.map(p => p._id);

            // 2. Count Stats based on assigned properties
            const myPropertiesCount = await Property.countDocuments({ assignedTo: _id });
            
            // 3. Leads associated with those properties OR assigned directly to subadmin
            const myLeadsCount = await Lead.countDocuments({ 
                $or: [{ propertyId: { $in: myPropertyIds } }, { assignedTo: _id }] 
            });

            // 4. Site Visit Bookings (Assuming a Booking model exists, otherwise 0)
            // const myBookingsCount = await Booking.countDocuments({ assignedTo: _id });
            
            stats = {
                totalUsers: 0, // Hidden in UI
                totalProperties: myPropertiesCount,
                totalLeads: myLeadsCount,
                totalRevenue: 0, // Hidden in UI
                pendingApprovals: 0, // Or pending tasks count
                conversionRate: 0 // Can be calculated for subadmin specifically
            };

            // 5. Fetch Leads for the "Recent Leads" table
            recentLeads = await Lead.find({ 
                $or: [{ propertyId: { $in: myPropertyIds } }, { assignedTo: _id }] 
            })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('propertyId', 'title');
        }

        res.json({
            ...stats,
            recentLeads
        });

    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};