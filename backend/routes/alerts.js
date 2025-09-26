const express = require('express');
const Alert = require('../models/Alert');
const router = express.Router();

// Get alerts for user (from token)
router.get('/', async (req, res) => {
  try {
    // For now, get all, but should filter by user
    const alerts = await Alert.find().populate('product').sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark as read
router.put('/:id/read', async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
