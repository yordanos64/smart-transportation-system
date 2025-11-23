const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  start: { type: String, required: true },
  end: { type: String, required: true },
  distance: Number,
  estimatedTime: Number,
  emissionsSaved: Number, // Track for sustainability
  passengers: Number
});

module.exports = mongoose.model('Route', routeSchema);