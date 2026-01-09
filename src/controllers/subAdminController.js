import User from '../models/User.js';

// @desc    Get all Sub Admins
// @route   GET /api/subadmins
export const getSubAdmins = async (req, res) => {
  try {
    const subadmins = await User.find({ role: 'subadmin' }).select('-password');
    res.json(subadmins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update Sub Admin Permissions
// @route   PATCH /api/subadmins/:id
export const updateSubAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'subadmin') {
        return res.status(404).json({ message: 'Sub-admin not found' });
    }

    // Basic Updates
    if (req.body.name) user.name = req.body.name;
    if (req.body.phone) user.phone = req.body.phone;
    if (req.body.permissions) user.permissions = req.body.permissions;
    if (req.body.isBlocked !== undefined) user.isBlocked = req.body.isBlocked;

    // ✅ FIX: Password tabhi update karein jab woh bheja gaya ho
    if (req.body.password && req.body.password.trim() !== '') {
        // Hashing will be handled by User model 'pre-save' hook
        user.password = req.body.password;
    }

    await user.save();
    res.json({ message: 'Sub-admin updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete Sub Admin
// @route   DELETE /api/subadmins/:id
export const deleteSubAdmin = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Sub-admin removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};