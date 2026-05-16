const express = require('express');
const { protect } = require('../middleware/auth');
const { createOrderFromCart, getOrderHistory, getOrderById } = require('../controllers/orderController');

const router = express.Router();

router.use(protect);
router.post('/', createOrderFromCart);
router.get('/', getOrderHistory);
router.get('/:id', getOrderById);

module.exports = router;
