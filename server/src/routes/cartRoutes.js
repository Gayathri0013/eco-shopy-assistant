const express = require('express');
const { protect } = require('../middleware/auth');
const { getCart, addCartItem, updateCartItem, removeCartItem } = require('../controllers/cartController');

const router = express.Router();

router.use(protect);
router.get('/', getCart);
router.post('/', addCartItem);
router.put('/:itemId', updateCartItem);
router.delete('/:itemId', removeCartItem);

module.exports = router;
