const express = require('express');
const Wishlist = require('../models/Wishlist');
const router = express.Router();

// Create wishlist
router.post('/', async (req, res) => {
  try {
    const { user, products } = req.body;
    const wishlist = new Wishlist({ user, products });
    await wishlist.save();
    res.status(201).json(wishlist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read all wishlists
router.get('/', async (req, res) => {
  try {
    const wishlists = await Wishlist.find().populate('user').populate('products').sort({ createdAt: -1 });
    res.json(wishlists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read single wishlist
router.get('/:id', async (req, res) => {
  try {
    const wishlist = await Wishlist.findById(req.params.id).populate('user').populate('products');
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update wishlist
router.put('/:id', async (req, res) => {
  try {
    const { user, products } = req.body;
    const wishlist = await Wishlist.findByIdAndUpdate(req.params.id, { user, products }, { new: true }).populate('user').populate('products');
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete wishlist
router.delete('/:id', async (req, res) => {
  try {
    const wishlist = await Wishlist.findByIdAndDelete(req.params.id);
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });
    res.json({ message: 'Wishlist deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
