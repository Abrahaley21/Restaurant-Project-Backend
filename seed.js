const Product = require('./models/Product');

const sampleProducts = [
  { name: 'Zigni with Injera', category: 'Main Courses', price: 18.50, description: 'Slow-cooked beef stew with a traditional spiced sauce, served with injera.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900' },
  { name: 'Vegetarian Combination', category: 'Vegetarian', price: 17.00, description: 'A colourful selection of lentils, vegetables and traditional sauces served with injera.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900' },
  { name: 'Sambusa', category: 'Starters', price: 7.50, description: 'Crispy pastry filled with seasoned lentils or vegetables.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900' },
  { name: 'Shiro', category: 'Main Courses', price: 16.50, description: 'A comforting chickpea stew with aromatic spices.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900' },
  { name: 'Fresh Salad', category: 'Vegetarian', price: 8.00, description: 'Fresh seasonal vegetables with a light house dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900' },
  { name: 'Baklava', category: 'Desserts', price: 6.00, description: 'Sweet layered pastry with nuts and syrup.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=900' },
  { name: 'Ethiopian Coffee', category: 'Drinks', price: 4.00, description: 'Traditional aromatic coffee, freshly prepared.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900' },
  { name: 'Spiced Tea', category: 'Drinks', price: 3.50, description: 'Warm tea infused with fragrant spices.', image: 'https://images.unsplash.com/photo-1544787219-7f47-r?auto=format&w=900' }
];

module.exports = async function seedProducts() {
  const count = await Product.countDocuments();
  if (!count) {
    await Product.insertMany(sampleProducts);
    console.log('Sample menu added');
  }
};
