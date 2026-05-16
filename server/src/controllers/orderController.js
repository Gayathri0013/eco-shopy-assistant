const Cart = require('../models/cartModel');
const Order = require('../models/orderModel');

const createOrderFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product', 'title price image');
    if (!cart || cart.cartItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty. Add items before placing an order.' });
    }

    const orderItems = cart.cartItems.map((item) => ({
      product: item.product._id,
      title: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.image,
    }));

    const itemsPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalPrice = itemsPrice;

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      itemsPrice,
      totalPrice,
    });

    cart.cartItems = [];
    await cart.save();

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

const getOrderHistory = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findOne({ _id: id, user: req.user._id });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrderFromCart,
  getOrderHistory,
  getOrderById,
};
