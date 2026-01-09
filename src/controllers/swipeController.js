import Swipe from '../models/Swipe.js';
import Lead from '../models/Lead.js';
import Property from '../models/Property.js';

// @desc    Record a swipe (Like/Pass)
// @route   POST /api/swipes
export const recordSwipe = async (req, res) => {
  const { propertyId, action } = req.body; // action: 'liked' or 'passed'
  const userId = req.user._id;

  try {
    // 1. Save the swipe
    const swipe = await Swipe.create({ userId, propertyId, action });

    // 2. If Liked, Auto-create a Lead for Admin
    if (action === 'liked') {
        const property = await Property.findById(propertyId);
        
        // Check if lead already exists
        const leadExists = await Lead.findOne({ propertyId, userId });
        
        if (!leadExists && property) {
            await Lead.create({
                propertyId,
                propertyTitle: property.title,
                userId,
                userName: req.user.name,
                userPhone: req.user.phone || 'Not provided',
                status: 'open'
            });
        }
    }

    res.status(201).json({ message: `Property ${action}`, swipe });
  } catch (error) {
    // Duplicate swipe check (MongoDB Error 11000)
    if (error.code === 11000) {
        return res.status(400).json({ message: 'Already swiped on this property' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get properties NOT yet swiped by user (For the Feed)
// @route   GET /api/swipes/feed
export const getSwipeFeed = async (req, res) => {
    try {
        const userId = req.user._id;

        // Get IDs of properties user already swiped
        const swipedPropertyIds = await Swipe.find({ userId }).distinct('propertyId');

        // Find properties NOT in that list
        const properties = await Property.find({
            _id: { $nin: swipedPropertyIds },
            status: 'published' // Only show approved/published properties
        }).limit(10); // Load 10 at a time

        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};