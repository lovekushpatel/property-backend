import User from '../models/User.js';
import Property from '../models/Property.js';
import Lead from '../models/Lead.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';

// 1. Basic Cards Data
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalProperties = await Property.countDocuments();
    const pendingApprovals = await Property.countDocuments({ status: 'pending' });
    const totalLeads = await Lead.countDocuments();
    const activeBookings = await Booking.countDocuments({ status: 'confirmed' });
    
    // Calculate Total Revenue from successful payments
    const revenueData = await Payment.aggregate([
      { $match: { status: 'success' } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);
    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    // Calculate Conversion Rate
    const closedLeads = await Lead.countDocuments({ status: 'closed' });
    const conversionRate = totalLeads > 0 ? ((closedLeads / totalLeads) * 100).toFixed(1) : 0;

    res.json({
      totalUsers, totalProperties, totalLeads, totalRevenue, pendingApprovals, activeBookings, conversionRate
    });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// 2. Leads Bar Chart Data (Monthly)
export const getGraphData = async (req, res) => {
    try {
        const data = await Lead.aggregate([
            { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);
        const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        // Ensure all months return (even if 0) - Simplified for now to return what DB has
        const chartData = data.map(item => ({ name: months[item._id], leads: item.count }));
        res.json(chartData);
    } catch (error) { res.status(500).json({ message: error.message }); }
};

// 3. Revenue Area Chart Data (Monthly) -> NEW FUNCTION
export const getRevenueGraphData = async (req, res) => {
    try {
        const data = await Payment.aggregate([
            { $match: { status: 'success' } },
            { $group: { _id: { $month: "$createdAt" }, total: { $sum: "$amount" } } },
            { $sort: { _id: 1 } }
        ]);
        const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const chartData = data.map(item => ({ name: months[item._id], total: item.total }));
        res.json(chartData);
    } catch (error) { res.status(500).json({ message: error.message }); }
};

// 4. Property Category Donut Chart -> NEW FUNCTION
export const getPropertyStats = async (req, res) => {
    try {
        const data = await Property.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } }
        ]);
        const chartData = data.map(item => ({ 
            name: item._id.charAt(0).toUpperCase() + item._id.slice(1), 
            value: item.count 
        }));
        res.json(chartData);
    } catch (error) { res.status(500).json({ message: error.message }); }
};