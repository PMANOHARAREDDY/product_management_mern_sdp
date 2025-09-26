const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// Simple chatbot for finding deals
router.post('/chat', async (req, res) => {
  const { message } = req.body;
  let response = 'Sorry, I didn\'t understand that.';

  const lowerMessage = message.toLowerCase();

  try {
    if (lowerMessage.includes('find deals') || lowerMessage.includes('deals on') || lowerMessage.includes('show deals')) {
      const deals = await Product.find({ $expr: { $lt: ['$currentPrice', '$desiredPrice'] } });
      if (deals.length > 0) {
        response = 'Here are current deals:\n' + deals.map(d => `${d.name}: $${d.currentPrice} (desired: $${d.desiredPrice})`).join('\n');
      } else {
        response = 'No deals available right now. Add products with current price below desired price.';
      }
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = 'Hello! How can I help you find deals today?';
    } else if (lowerMessage.includes('help')) {
      response = 'I can show you deals on products. Try "find deals" or "show deals".';
    } else if (lowerMessage.includes('thank')) {
      response = 'You\'re welcome!';
    } else if (lowerMessage.includes('bye')) {
      response = 'Goodbye! Happy shopping!';
    }
  } catch (err) {
    response = 'Error fetching data.';
  }

  res.json({ response });
});

module.exports = router;
