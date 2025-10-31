const express = require('express');
const router = express.Router();
const Campaign = require('../models/campaign');
const { protect } = require('../middleware/auth');


// ✅ Get all campaigns (public)
router.get('/', async (req, res) => {
  try {
    const campaigns = await Campaign.find().populate('createdBy', 'name email');
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ✅ Create campaign (admin only)
router.post('/', protect, async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ msg: 'Not authorized' });

    const user = req.user; // req.user is just id from token
    // You can fetch full user if needed:
    // const userData = await User.findById(user);

    if (req.user.role !== 'admin') {
      return res.status(403).json({ msg: 'Access denied. Admin only.' });
    }

    const { title, description, goal } = req.body;
    const campaign = new Campaign({
      title,
      description,
      goal,
      createdBy: req.user.id || req.user, // handle both id and object
    });

    await campaign.save();
    res.json(campaign);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;


