const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Every route below requires: logged in AND role === 'delivery'
router.use(protect, authorize('delivery'));

// @desc    Toggle delivery partner's availability
// @route   PUT /api/delivery/availability
router.put('/availability', async (req, res) => {
  const User = require('../models/User');
  try {
    const user = await User.findById(req.user.id);
    user.isAvailable = !user.isAvailable;
    await user.save();
    res.json({ message: `Availability set to ${user.isAvailable}` });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// NOTE: Assigned shipments/orders endpoints will live here once the
// Order model exists (next build step) — e.g. GET /api/delivery/orders

module.exports = router;
