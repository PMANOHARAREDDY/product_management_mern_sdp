const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/wishlists', require('./routes/wishlists'));
app.use('/api/alerts', require('./routes/alerts'));
app.use('/api/chatbot', require('./routes/chatbot'));

app.get('/', (req, res) => {
  res.send('Product Wishlist Manager API');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
