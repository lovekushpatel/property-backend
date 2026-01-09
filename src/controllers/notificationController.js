import Notification from '../models/Notification.js';

// @desc    Get notifications for logged in user (or global)
// @route   GET /api/notifications
export const getNotifications = async (req, res) => {
  try {
    // Get notifications specifically for this user OR global notifications (recipient: null)
    const notifications = await Notification.find({ 
        $or: [{ recipient: req.user._id }, { recipient: null }] 
    }).sort({ createdAt: -1 }).limit(20);
    
    res.json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ message: "Server error fetching notifications" });
  }
};

// @desc    Mark notification as read
// @route   PATCH /api/notifications/:id/read
export const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id, 
            { isRead: true },
            { new: true } // Return updated document
        );

        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        res.json({ success: true, notification });
    } catch (error) {
        console.error("Error updating notification:", error);
        res.status(500).json({ message: "Server error updating notification" });
    }
};