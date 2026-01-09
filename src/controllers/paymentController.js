import Payment from '../models/Payment.js';

// @desc    Get all payments
// @route   GET /api/payments
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Record a new payment
// @route   POST /api/payments
export const createPayment = async (req, res) => {
  try {
    const payment = await Payment.create({
      ...req.body,
      userId: req.user._id // Logged in user
    });
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const updatePaymentStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'success' or 'failed'
        const payment = await Payment.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            { new: true }
        );
        res.json(payment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};