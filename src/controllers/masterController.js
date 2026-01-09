import Master from '../models/Master.js';

// @desc    Get data by type (categories or amenities)
// @route   GET /api/masters?type=category
export const getMasters = async (req, res) => {
  const { type } = req.query;
  try {
    const query = type ? { type } : {};
    const data = await Master.find(query).sort({ name: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new Category or Amenity
// @route   POST /api/masters
export const createMaster = async (req, res) => {
  const { type, name, icon } = req.body;
  try {
    const exists = await Master.findOne({ type, name: { $regex: new RegExp(`^${name}$`, 'i') } });
    if (exists) {
        return res.status(400).json({ message: `${name} already exists in ${type}` });
    }

    const master = await Master.create({ type, name, icon });
    res.status(201).json(master);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete item
// @route   DELETE /api/masters/:id
export const deleteMaster = async (req, res) => {
  try {
    await Master.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};