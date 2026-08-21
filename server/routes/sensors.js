const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');

router.post('/data', async (req, res) => {
  try {
    const entry = new SensorData(req.body);
    await entry.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/latest', async (req, res) => {
  try {
    const data = await SensorData.findOne().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;

    const data = await SensorData.find()
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(data.reverse());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/controls', async (req, res) => {
  try {
    const last = await SensorData.findOne().sort({ createdAt: -1 });

    if (last) {
      last.relay = req.body.relay;
      last.buzzer = req.body.buzzer;
      await last.save();
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;