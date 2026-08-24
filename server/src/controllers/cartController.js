const mongoose = require('mongoose');
const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product', 'title price image category');
    if (!cart) {
      return res.json({ success: true, data: { cartItems: [] } });
    }
    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

const addCartItem = async (req, res, next) => {
  try {
    const { productId, quantity = 1, product: productData } = req.body;

    if (!productId && !productData) {
      return res.status(400).json({ success: false, message: 'Product data is required' });
    }

    const amount = Number(quantity);
    if (!amount || amount < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    let product = null;
    if (productId && mongoose.isValidObjectId(productId)) {
      product = await Product.findById(productId);
    }

    if (!product && productData) {
      product = await Product.findOne({
        title: productData.title,
        price: productData.price,
        image: productData.image,
      });

      if (!product) {
        product = await Product.create({
          title: productData.title || 'Untitled Product',
          description: productData.description || '',
          price: productData.price ?? 0,
          category: productData.category || 'general',
          image: productData.image || '',
          stock: productData.stock ?? 0,
        });
      }
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, cartItems: [{ product: product._id, quantity: amount }] });
    } else {
      const existingItemIndex = cart.cartItems.findIndex((item) => item.product.equals(product._id));
      if (existingItemIndex >= 0) {
        cart.cartItems[existingItemIndex].quantity += amount;
      } else {
        cart.cartItems.push({ product: product._id, quantity: amount });
      }
      await cart.save();
    }

    const populatedCart = await cart.populate('cartItems.product', 'title price image category');
    res.status(201).json({ success: true, data: populatedCart });
  } catch (error) {
    next(error);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    const amount = Number(quantity);
    if (!amount || amount < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const item = cart.cartItems.id(itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    item.quantity = amount;
    await cart.save();

    const populatedCart = await cart.populate('cartItems.product', 'title price image category');
    res.json({ success: true, data: populatedCart });
  } catch (error) {
    next(error);
  }
};

const removeCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const beforeLength = cart.cartItems.length;
    cart.cartItems = cart.cartItems.filter((item) => String(item._id) !== String(itemId));

    if (cart.cartItems.length === beforeLength) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    await cart.save();

    const populatedCart = await cart.populate('cartItems.product', 'title price image category');
    res.json({ success: true, data: populatedCart });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
};
