const express = require('express');
const Product = require('../models/Product');
const Alert = require('../models/Alert');
const Wishlist = require('../models/Wishlist');
const router = express.Router();

// Create product
router.post('/', async (req, res) => {
  try {
    const { name, url, currentPrice, desiredPrice, category } = req.body;
    const product = new Product({ name, url, currentPrice, desiredPrice, category });
    await product.save();
    product.priceHistory.push({ price: currentPrice, date: new Date() });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const oldProduct = await Product.findById(req.params.id);
    const { name, url, currentPrice, desiredPrice, category } = req.body;
    const updateData = { name, url, currentPrice, desiredPrice, category };
    if (currentPrice !== oldProduct.currentPrice) {
      updateData.priceHistory = [...oldProduct.priceHistory, { price: currentPrice, date: new Date() }];
    }
    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    // Check for price drop and create alerts
    if (product.currentPrice <= product.desiredPrice) {
      const wishlists = await Wishlist.find({ products: product._id }).populate('user');
      for (const wishlist of wishlists) {
        const alert = new Alert({
          user: wishlist.user._id,
          product: product._id,
          message: `Price drop alert: ${product.name} is now $${product.currentPrice} (desired: $${product.desiredPrice})`
        });
        await alert.save();
      }
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get deals (products where currentPrice < desiredPrice)
router.get('/deals', async (req, res) => {
  try {
    const deals = await Product.find({ $expr: { $lt: ['$currentPrice', '$desiredPrice'] } });
    res.json(deals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed sample data
router.post('/seed', async (req, res) => {
  try {
    const sampleProducts = [
      { name: 'Wireless Headphones', url: 'https://example.com/headphones', currentPrice: 50, desiredPrice: 80, category: 'Electronics' },
      { name: 'Running Shoes', url: 'https://example.com/shoes', currentPrice: 60, desiredPrice: 100, category: 'Sports' },
      { name: 'Coffee Maker', url: 'https://example.com/coffee', currentPrice: 40, desiredPrice: 70, category: 'Appliances' },
      { name: 'Laptop Stand', url: 'https://example.com/stand', currentPrice: 25, desiredPrice: 35, category: 'Accessories' },
      { name: 'Smart Watch', url: 'https://example.com/watch', currentPrice: 150, desiredPrice: 200, category: 'Electronics' },
      { name: 'Yoga Mat', url: 'https://example.com/mat', currentPrice: 20, desiredPrice: 30, category: 'Sports' },
      { name: 'Blender', url: 'https://example.com/blender', currentPrice: 45, desiredPrice: 60, category: 'Appliances' },
      { name: 'Phone Case', url: 'https://example.com/case', currentPrice: 10, desiredPrice: 15, category: 'Accessories' },
      { name: 'Tablet', url: 'https://example.com/tablet', currentPrice: 200, desiredPrice: 250, category: 'Electronics' },
      { name: 'Dumbbells', url: 'https://example.com/dumbbells', currentPrice: 30, desiredPrice: 50, category: 'Sports' }
    ];
    await Product.insertMany(sampleProducts);
    res.json({ message: 'Sample products added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
