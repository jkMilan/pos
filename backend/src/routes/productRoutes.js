const express = require('express');
const { getProducts, createProduct } = require('../controllers/productController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply the verifyToken middleware to all routes in this file
router.use(verifyToken);

router.get('/', getProducts);
router.post('/', createProduct);

module.exports = router;