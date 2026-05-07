const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getCart);
router.post('/', protect, addToCart);
router.put('/:foodId', protect, updateCartItem);
router.delete('/clear', protect, clearCart);
router.delete('/:foodId', protect, removeFromCart);

module.exports = router;
