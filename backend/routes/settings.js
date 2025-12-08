const express = require('express');
const ViewerSettings = require('../models/ViewerSettings');

const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const settings = new ViewerSettings(req.body);
    await settings.save();

    res.json({
      success: true,
      message: 'Settings saved successfully',
      data: settings,
    });
  } catch (error) {
    console.error('Save settings error:', error);
    res.status(500).json({ error: 'Failed to save settings' });
  }
});

// Get all settings
router.get('/', async (req, res) => {
  try {
    const settings = await ViewerSettings.find().sort({ timestamp: -1 });
    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Get latest settings
router.get('/latest', async (req, res) => {
  try {
    const settings = await ViewerSettings.findOne().sort({ timestamp: -1 });
    res.json(settings);
  } catch (error) {
    console.error('Get latest settings error:', error);
    res.status(500).json({ error: 'Failed to fetch latest settings' });
  }
});

module.exports = router;
