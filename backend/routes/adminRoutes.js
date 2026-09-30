const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const User = require('../models/User');

// Every route below requires: logged in AND role === 'admin'
router.use(protect, authorize('admin'));

// @desc    Get all users (for admin's "Manage Users" screen)
// @route   GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Block or unblock a user
// @route   PUT /api/admin/users/:id/status
router.put('/users/:id/status', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isActive = !user.isActive;
    await user.save();

    res.json({ message: `User is now ${user.isActive ? 'active' : 'blocked'}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Admin creates a Delivery Partner or another Admin account
// @route   POST /api/admin/users
router.post('/users', async (req, res) => {
  try {
    const { name, email, password, role, vehicleNumber } = req.body;

    if (!['admin', 'delivery'].includes(role)) {
      return res.status(400).json({ message: "Role must be 'admin' or 'delivery'" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({ name, email, password, role, vehicleNumber });
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
