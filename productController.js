const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  const filter = { available: true };
  if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
  const products = await Product.find(filter).sort({ category: 1, name: 1 });
  res.json(products);
};

exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Dish not found.' });
  res.json(product);
};

exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Dish not found.' });
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Dish not found.' });
  res.json({ message: 'Dish deleted.' });
};
