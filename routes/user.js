const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Donation = require('../models/donation');
const { protect } = require('../middleware/auth');

// ✅ Get user profile + their donations
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const donations = await Donation.find({ user: req.user.id }).populate('campaign');
    res.json({ user, donations });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
