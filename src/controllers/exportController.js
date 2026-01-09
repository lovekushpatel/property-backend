import { Parser } from 'json2csv';
import Lead from '../models/Lead.js';
import User from '../models/User.js';

// @desc    Download Leads CSV
// @route   GET /api/export/leads
export const exportLeads = async (req, res) => {
  try {
    const leads = await Lead.find().populate('userId', 'name email');
    
    const fields = ['_id', 'userName', 'userPhone', 'propertyTitle', 'status', 'createdAt'];
    const opts = { fields };
    
    // Convert JSON to CSV
    const parser = new Parser(opts);
    const csv = parser.parse(leads);

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};