import Fare from '../models/Fare.js';

// @desc    Get all area fares
// @route   GET /api/fares
export const getFares = async (req, res) => {
  try {
    const fares = await Fare.find().sort({ areaName: 1 });
    res.json(fares);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add or Update Area Fare
// @route   POST /api/fares
export const saveFare = async (req, res) => {
  const { areaName, amount } = req.body;
  try {
    // Check if area exists, then update, else create (Upsert)
    let fare = await Fare.findOne({ areaName: { $regex: new RegExp(`^${areaName}$`, 'i') } });

    if (fare) {
      fare.amount = amount;
      await fare.save();
      return res.json({ message: 'Fare updated', fare });
    }

    fare = await Fare.create({ areaName, amount });
    res.status(201).json({ message: 'New area fare added', fare });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete Fare Area
// @route   DELETE /api/fares/:id
export const deleteFare = async (req, res) => {
  try {
    await Fare.findByIdAndDelete(req.params.id);
    res.json({ message: 'Area removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};