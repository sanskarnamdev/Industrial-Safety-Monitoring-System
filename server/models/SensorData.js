const mongoose = require('mongoose');

const SensorSchema = new mongoose.Schema({
  gas:      { type: Number, default: 0 },
  temp:     { type: Number, default: 0 },
  humidity: { type: Number, default: 0 },
  sound:    { type: Number, default: 0 },
  flame:    { type: Boolean, default: false },
  motion:   { type: Boolean, default: false },
  relay:    { type: Boolean, default: false },
  buzzer:   { type: Boolean, default: false },
  createdAt:{ type: Date, default: Date.now }
});

module.exports = mongoose.model('SensorData', SensorSchema);