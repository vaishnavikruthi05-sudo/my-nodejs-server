const express = require('express');
const router = express.Router();
const Donation = require('../models/donation');
const Campaign = require('../models/campaign');
const { protect } = require('../middleware/auth');


// ✅ Donate to a campaign
router.post('/:campaignId', protect, async (req, res) => {
  try {
    const { amount } = req.body;
    const { campaignId } = req.params;

    const donation = new Donation({
      user: req.user.id,
      campaign: campaignId,
      amount,
    });

    await donation.save();

    // Update campaign total
    const campaign = await Campaign.findById(campaignId);
    if (campaign) {
      campaign.currentAmount += amount;
      await campaign.save();
    }

    res.json(donation);
  } catch (err) {
    console.error('❌ Donation error:', err.message);
    res.status(500).json({ msg: err.message });
  }
});

// ✅ Get user's donations
router.get('/my', protect, async (req, res) => {
  try {
    const donations = await Donation.find({ user: req.user.id }).populate('campaign');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;

