const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  currentPrice: { type: Number, required: true },
  desiredPrice: { type: Number, required: true },
  category: { type: String, default: 'General' },
  priceHistory: [{ price: Number, date: { type: Date, default: Date.now } }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', productSchema);
