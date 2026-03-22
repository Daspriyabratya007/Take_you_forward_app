const express = require('express');
const router = express.Router();

// Import route modules
// const userRoutes = require('./userRoutes');
// const productRoutes = require('./productRoutes');
// const orderRoutes = require('./orderRoutes');

// Mount routes
// router.use('/users', userRoutes);
// router.use('/products', productRoutes);
// router.use('/orders', orderRoutes);

// Welcome route
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Take You Forward Retail API',
    version: '1.0.0',
    documentation: '/api/docs',
  });
});

module.exports = router;
