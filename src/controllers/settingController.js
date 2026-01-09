import Setting from '../models/Setting.js';

// @desc    Get Settings (Create default if not exists)
// @route   GET /api/settings
export const getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    
    // Agar pehli baar run ho raha hai, to default create karein
    if (!settings) {
      settings = await Setting.create({});
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update Settings
// @route   PUT /api/settings
export const updateSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) settings = await Setting.create({});

    // Update fields
    settings.companyName = req.body.companyName || settings.companyName;
    settings.contactEmail = req.body.contactEmail || settings.contactEmail;
    settings.contactPhone = req.body.contactPhone || settings.contactPhone;
    settings.address = req.body.address || settings.address;
    
    if(req.body.paymentMethods) settings.paymentMethods = req.body.paymentMethods;
    if(req.body.security) settings.security = req.body.security;

    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};