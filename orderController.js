const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
  try {
    const { items, customerName, phone, address, notes } = req.body;
    if (!Array.isArray(items) || !items.length || !customerName || !phone || !address) {
      return res.status(400).json({ message: 'Please provide your contact details and at least one item.' });
    }

    // Always calculate prices from the database; never trust prices sent by the browser.
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      if (!product || !product.available) return res.status(400).json({ message: 'One of the selected dishes is unavailable.' });
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity });
      total += product.price * quantity;
    }

    const order = await Order.create({
      user: req.user._id, items: orderItems, customerName, phone, address, notes, total
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Could not place order.' });
  }
};

exports.myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

exports.allOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};

exports.updateOrder = async (req, res) => {
  const allowed = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  res.json(order);
};
