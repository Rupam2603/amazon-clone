const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Amazon Clone API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Something went wrong!',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Seed data with guaranteed working images
const seedProducts = [
  { title: 'Samsung Galaxy S24 Ultra 5G', description: 'Samsung Galaxy S24 Ultra with S Pen, 200MP camera', price: 129999, mrp: 144999, discount: 10, images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Smartphones', brand: 'Samsung', rating: 4.5, numReviews: 2453, stock: 50, seller: 'Samsung India', isPrime: true, isFeatured: true, isDealOfDay: true, tags: ['smartphone', '5g', 'samsung'] },
  { title: 'Apple iPhone 15 Pro Max (256 GB)', description: 'iPhone 15 Pro Max with A17 Pro chip', price: 156900, mrp: 159900, discount: 2, images: ['https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Smartphones', brand: 'Apple', rating: 4.6, numReviews: 5621, stock: 30, seller: 'Appario Retail', isPrime: true, isFeatured: true, tags: ['iphone', 'apple', 'smartphone'] },
  { title: 'boAt Rockerz 450 Bluetooth Headphone', description: 'Wireless headphone with 40mm drivers', price: 1299, mrp: 3990, discount: 67, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Headphones', brand: 'boAt', rating: 4.1, numReviews: 89234, stock: 500, seller: 'boAt India', isPrime: true, isFeatured: true, isDealOfDay: true, tags: ['headphones', 'bluetooth', 'wireless'] },
  { title: 'HP Laptop 15s, 12th Gen Intel Core i5', description: '15.6" FHD, 8GB RAM, 512GB SSD', price: 52990, mrp: 68444, discount: 23, images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Laptops', brand: 'HP', rating: 4.2, numReviews: 3412, stock: 25, seller: 'HP India', isPrime: true, isFeatured: true, tags: ['laptop', 'hp', 'intel'] },
  { title: 'Sony WH-1000XM5 Wireless Noise Cancelling', description: 'Industry leading noise cancellation', price: 26990, mrp: 34990, discount: 23, images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Headphones', brand: 'Sony', rating: 4.4, numReviews: 1523, stock: 40, seller: 'Sony India', isPrime: true, tags: ['headphones', 'noise-cancelling', 'sony'] },
  { title: 'Levi\'s Men\'s Regular Fit Jeans', description: 'Classic regular fit jeans, 100% cotton denim', price: 1799, mrp: 3599, discount: 50, images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Fashion', subcategory: 'Men Clothing', brand: 'Levi\'s', rating: 4.2, numReviews: 15234, stock: 200, seller: 'Levi Strauss India', isPrime: true, isFeatured: true, tags: ['jeans', 'mens', 'fashion'] },
  { title: 'Nike Revolution 6 Running Shoes', description: 'Lightweight running shoes with soft foam midsole', price: 2695, mrp: 3695, discount: 27, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Fashion', subcategory: 'Footwear', brand: 'Nike', rating: 4.3, numReviews: 8923, stock: 150, seller: 'Nike India', isPrime: true, tags: ['shoes', 'running', 'nike'] },
  { title: 'US Polo Assn. Men\'s Regular Fit T-Shirt', description: 'Pure cotton crew neck t-shirt', price: 599, mrp: 1299, discount: 54, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Fashion', subcategory: 'Men Clothing', brand: 'US Polo', rating: 4.1, numReviews: 23456, stock: 300, seller: 'Arvind Fashions', isPrime: true, isDealOfDay: true, tags: ['tshirt', 'mens', 'polo'] },
  { title: 'Prestige Iris 750 Watt Mixer Grinder', description: '3 stainless steel jars, powerful 750W motor', price: 2899, mrp: 4995, discount: 42, images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Home & Kitchen', subcategory: 'Kitchen Appliances', brand: 'Prestige', rating: 4.3, numReviews: 34567, stock: 100, seller: 'TTK Prestige', isPrime: true, isFeatured: true, tags: ['mixer', 'grinder', 'kitchen'] },
  { title: 'Pigeon by Stovekraft Favourite Cooktop', description: 'Crystal Glass, feather touch buttons', price: 1499, mrp: 2995, discount: 50, images: ['https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Home & Kitchen', subcategory: 'Kitchen Appliances', brand: 'Pigeon', rating: 4.0, numReviews: 56789, stock: 200, seller: 'Stovekraft India', isPrime: true, isDealOfDay: true, tags: ['induction', 'cooktop', 'kitchen'] },
  { title: 'Atomic Habits by James Clear', description: 'An Easy & Proven Way to Build Good Habits', price: 379, mrp: 799, discount: 53, images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Books', subcategory: 'Self Help', brand: 'Penguin', rating: 4.7, numReviews: 145678, stock: 500, seller: 'Amazon', isPrime: true, isFeatured: true, tags: ['books', 'self-help', 'habits'] },
  { title: 'The Psychology of Money by Morgan Housel', description: 'Timeless lessons on wealth, greed, and happiness.', price: 299, mrp: 399, discount: 25, images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Books', subcategory: 'Finance', brand: 'Jaico', rating: 4.6, numReviews: 98765, stock: 400, seller: 'Amazon', isPrime: true, tags: ['books', 'finance', 'money'] },
  { title: 'Himalaya Neem Face Wash 200ml', description: 'Purifying neem face wash that gently cleanses impurities.', price: 180, mrp: 220, discount: 18, images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Beauty', subcategory: 'Skin Care', brand: 'Himalaya', rating: 4.3, numReviews: 67890, stock: 1000, seller: 'Himalaya Wellness', isPrime: true, tags: ['face-wash', 'skincare', 'himalaya'] },
  { title: 'Lakme 9 to 5 Primer + Matte Lipstick', description: 'Long-lasting matte finish lipstick', price: 450, mrp: 650, discount: 31, images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Beauty', subcategory: 'Makeup', brand: 'Lakme', rating: 4.1, numReviews: 23456, stock: 300, seller: 'Hindustan Unilever', isPrime: true, isFeatured: true, tags: ['lipstick', 'makeup', 'lakme'] },
  { title: 'LEGO Classic Creative Bricks 10692', description: '221 pieces creative building set for ages 4+', price: 1499, mrp: 1999, discount: 25, images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Toys', subcategory: 'Building Sets', brand: 'LEGO', rating: 4.7, numReviews: 12345, stock: 80, seller: 'Amazon', isPrime: true, isFeatured: true, tags: ['lego', 'toys', 'building'] },
  { title: 'Yonex MAVIS 350 Nylon Shuttlecock', description: 'Durable nylon shuttlecocks', price: 699, mrp: 890, discount: 21, images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Sports', subcategory: 'Badminton', brand: 'Yonex', rating: 4.4, numReviews: 34567, stock: 200, seller: 'Yonex India', isPrime: true, tags: ['badminton', 'shuttlecock', 'sports'] },
  { title: 'OnePlus Nord CE 3 Lite 5G', description: '108MP main camera, 67W SUPERVOOC charging', price: 17999, mrp: 19999, discount: 10, images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Electronics', subcategory: 'Smartphones', brand: 'OnePlus', rating: 4.2, numReviews: 9876, stock: 60, seller: 'OnePlus India', isPrime: true, tags: ['smartphone', '5g', 'oneplus'] },
  { title: 'Havells Sylvania 1200mm Ceiling Fan', description: 'High performance ceiling fan', price: 1799, mrp: 2690, discount: 33, images: ['https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Home & Kitchen', subcategory: 'Home Appliances', brand: 'Havells', rating: 4.2, numReviews: 18234, stock: 100, seller: 'Havells India', isPrime: true, tags: ['fan', 'ceiling-fan', 'havells'] },
  { title: 'Fastrack Analog Men\'s Watch', description: 'Stylish analog watch with quartz movement', price: 1195, mrp: 1795, discount: 33, images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Fashion', subcategory: 'Watches', brand: 'Fastrack', rating: 4.0, numReviews: 12345, stock: 120, seller: 'Titan Company', isPrime: true, isDealOfDay: true, tags: ['watch', 'analog', 'fastrack'] },
  { title: 'Cadbury Celebrations Premium Gift Pack', description: 'Premium chocolate gift pack', price: 599, mrp: 720, discount: 17, images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], category: 'Grocery', subcategory: 'Chocolates', brand: 'Cadbury', rating: 4.4, numReviews: 45678, stock: 500, seller: 'Mondelez India', isPrime: true, tags: ['chocolate', 'gift', 'cadbury'] },
];

// Start server
const startServer = async () => {
  // Connect to in-memory MongoDB
  await connectDB();

  // Auto-seed data
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    console.log('Seeding database...');
    
    // Create admin user
    await User.create({ name: 'Admin User', email: 'admin@amazon.in', password: 'admin123', role: 'admin' });
    
    // Create test user
    await User.create({
      name: 'Test User', email: 'user@amazon.in', password: 'user123', role: 'user',
      addresses: [{ fullName: 'Test User', phone: '9876543210', addressLine1: '123 MG Road', city: 'Bangalore', state: 'Karnataka', pincode: '560001', isDefault: true }]
    });

    await Product.insertMany(seedProducts);
    console.log(`✅ Seeded ${seedProducts.length} products and 2 users`);
    console.log('   📧 Admin: admin@amazon.in / admin123');
    console.log('   📧 User:  user@amazon.in / user123');
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API Health: http://localhost:${PORT}/api/health`);
  });
};

startServer();
