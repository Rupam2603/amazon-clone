const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
dotenv.config();

const products = [
  { title: 'Samsung Galaxy S24 Ultra 5G', description: 'Samsung Galaxy S24 Ultra with S Pen, 200MP camera, Snapdragon 8 Gen 3 processor, 6.8" Dynamic AMOLED display', price: 129999, mrp: 144999, discount: 10, images: ['https://m.media-amazon.com/images/I/71lSEERRHrL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Smartphones', brand: 'Samsung', rating: 4.5, numReviews: 2453, stock: 50, seller: 'Samsung India', isPrime: true, isFeatured: true, isDealOfDay: true, tags: ['smartphone', '5g', 'samsung'] },
  { title: 'Apple iPhone 15 Pro Max (256 GB) - Natural Titanium', description: 'iPhone 15 Pro Max with A17 Pro chip, 48MP camera system, titanium design, USB-C, Action button', price: 156900, mrp: 159900, discount: 2, images: ['https://m.media-amazon.com/images/I/81SigpJN1KL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Smartphones', brand: 'Apple', rating: 4.6, numReviews: 5621, stock: 30, seller: 'Appario Retail', isPrime: true, isFeatured: true, tags: ['iphone', 'apple', 'smartphone'] },
  { title: 'boAt Rockerz 450 Bluetooth Headphone', description: 'Wireless headphone with 40mm drivers, 15H playback, padded ear cushions, integrated controls', price: 1299, mrp: 3990, discount: 67, images: ['https://m.media-amazon.com/images/I/61fzAXCncIL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Headphones', brand: 'boAt', rating: 4.1, numReviews: 89234, stock: 500, seller: 'boAt India', isPrime: true, isFeatured: true, isDealOfDay: true, tags: ['headphones', 'bluetooth', 'wireless'] },
  { title: 'HP Laptop 15s, 12th Gen Intel Core i5', description: '15.6" FHD, 8GB RAM, 512GB SSD, Intel UHD Graphics, Windows 11, Thin & Light', price: 52990, mrp: 68444, discount: 23, images: ['https://m.media-amazon.com/images/I/71MoRNnHiqL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Laptops', brand: 'HP', rating: 4.2, numReviews: 3412, stock: 25, seller: 'HP India', isPrime: true, isFeatured: true, tags: ['laptop', 'hp', 'intel'] },
  { title: 'Sony WH-1000XM5 Wireless Noise Cancelling', description: 'Industry leading noise cancellation, 30hr battery, multipoint connection, speak-to-chat', price: 26990, mrp: 34990, discount: 23, images: ['https://m.media-amazon.com/images/I/51aXvjzcukL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Headphones', brand: 'Sony', rating: 4.4, numReviews: 1523, stock: 40, seller: 'Sony India', isPrime: true, tags: ['headphones', 'noise-cancelling', 'sony'] },
  { title: 'Levi\'s Men\'s Regular Fit Jeans', description: 'Classic regular fit jeans, 100% cotton denim, 5-pocket styling, iconic Levi\'s quality', price: 1799, mrp: 3599, discount: 50, images: ['https://m.media-amazon.com/images/I/61-rPnrMz0L._UL1500_.jpg'], category: 'Fashion', subcategory: 'Men Clothing', brand: 'Levi\'s', rating: 4.2, numReviews: 15234, stock: 200, seller: 'Levi Strauss India', isPrime: true, isFeatured: true, tags: ['jeans', 'mens', 'fashion'] },
  { title: 'Nike Revolution 6 Running Shoes', description: 'Lightweight running shoes with soft foam midsole, breathable mesh upper, rubber outsole', price: 2695, mrp: 3695, discount: 27, images: ['https://m.media-amazon.com/images/I/71LMpR2imYL._UL1500_.jpg'], category: 'Fashion', subcategory: 'Footwear', brand: 'Nike', rating: 4.3, numReviews: 8923, stock: 150, seller: 'Nike India', isPrime: true, tags: ['shoes', 'running', 'nike'] },
  { title: 'US Polo Assn. Men\'s Regular Fit T-Shirt', description: 'Pure cotton crew neck t-shirt, regular fit, short sleeves, embroidered logo', price: 599, mrp: 1299, discount: 54, images: ['https://m.media-amazon.com/images/I/61d5II0SUML._UL1500_.jpg'], category: 'Fashion', subcategory: 'Men Clothing', brand: 'US Polo', rating: 4.1, numReviews: 23456, stock: 300, seller: 'Arvind Fashions', isPrime: true, isDealOfDay: true, tags: ['tshirt', 'mens', 'polo'] },
  { title: 'Prestige Iris 750 Watt Mixer Grinder', description: '3 stainless steel jars, powerful 750W motor, 3 speed control with incher, stainless steel blades', price: 2899, mrp: 4995, discount: 42, images: ['https://m.media-amazon.com/images/I/61Jymn5WYnL._SL1500_.jpg'], category: 'Home & Kitchen', subcategory: 'Kitchen Appliances', brand: 'Prestige', rating: 4.3, numReviews: 34567, stock: 100, seller: 'TTK Prestige', isPrime: true, isFeatured: true, tags: ['mixer', 'grinder', 'kitchen'] },
  { title: 'Pigeon by Stovekraft Favourite Induction Cooktop', description: 'Crystal Glass, feather touch buttons, 7 preset menus, LED display, 1800 watts', price: 1499, mrp: 2995, discount: 50, images: ['https://m.media-amazon.com/images/I/41Hv4KL-rlL._SL1000_.jpg'], category: 'Home & Kitchen', subcategory: 'Kitchen Appliances', brand: 'Pigeon', rating: 4.0, numReviews: 56789, stock: 200, seller: 'Stovekraft India', isPrime: true, isDealOfDay: true, tags: ['induction', 'cooktop', 'kitchen'] },
  { title: 'Atomic Habits by James Clear', description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones. Paperback edition.', price: 379, mrp: 799, discount: 53, images: ['https://m.media-amazon.com/images/I/91bYsX41DVL._SL1500_.jpg'], category: 'Books', subcategory: 'Self Help', brand: 'Penguin', rating: 4.7, numReviews: 145678, stock: 500, seller: 'Amazon', isPrime: true, isFeatured: true, tags: ['books', 'self-help', 'habits'] },
  { title: 'The Psychology of Money by Morgan Housel', description: 'Timeless lessons on wealth, greed, and happiness. Paperback.', price: 299, mrp: 399, discount: 25, images: ['https://m.media-amazon.com/images/I/81Dky+tD+pL._SL1500_.jpg'], category: 'Books', subcategory: 'Finance', brand: 'Jaico', rating: 4.6, numReviews: 98765, stock: 400, seller: 'Amazon', isPrime: true, tags: ['books', 'finance', 'money'] },
  { title: 'Himalaya Neem Face Wash 200ml', description: 'Purifying neem face wash that gently cleanses impurities. Soap-free, herbal formulation.', price: 180, mrp: 220, discount: 18, images: ['https://m.media-amazon.com/images/I/510dBnKC0jL._SL1100_.jpg'], category: 'Beauty', subcategory: 'Skin Care', brand: 'Himalaya', rating: 4.3, numReviews: 67890, stock: 1000, seller: 'Himalaya Wellness', isPrime: true, tags: ['face-wash', 'skincare', 'himalaya'] },
  { title: 'Lakme 9 to 5 Primer + Matte Lipstick', description: 'Long-lasting matte finish lipstick with built-in primer. Smooth texture, intense color payoff.', price: 450, mrp: 650, discount: 31, images: ['https://m.media-amazon.com/images/I/51VcWlBCJLL._SL1200_.jpg'], category: 'Beauty', subcategory: 'Makeup', brand: 'Lakme', rating: 4.1, numReviews: 23456, stock: 300, seller: 'Hindustan Unilever', isPrime: true, isFeatured: true, tags: ['lipstick', 'makeup', 'lakme'] },
  { title: 'LEGO Classic Creative Bricks 10692', description: '221 pieces creative building set for ages 4+, multiple colors and shapes', price: 1499, mrp: 1999, discount: 25, images: ['https://m.media-amazon.com/images/I/91VpucKSs3L._SL1500_.jpg'], category: 'Toys', subcategory: 'Building Sets', brand: 'LEGO', rating: 4.7, numReviews: 12345, stock: 80, seller: 'Amazon', isPrime: true, isFeatured: true, tags: ['lego', 'toys', 'building'] },
  { title: 'Yonex MAVIS 350 Nylon Shuttlecock (Pack of 6)', description: 'Durable nylon shuttlecocks, consistent flight performance, suitable for practice and club play', price: 699, mrp: 890, discount: 21, images: ['https://m.media-amazon.com/images/I/41C-TU-f-eL._SL1000_.jpg'], category: 'Sports', subcategory: 'Badminton', brand: 'Yonex', rating: 4.4, numReviews: 34567, stock: 200, seller: 'Yonex India', isPrime: true, tags: ['badminton', 'shuttlecock', 'sports'] },
  { title: 'OnePlus Nord CE 3 Lite 5G (8GB RAM, 128GB)', description: '108MP main camera, 67W SUPERVOOC charging, Snapdragon 695, 6.72" 120Hz display', price: 17999, mrp: 19999, discount: 10, images: ['https://m.media-amazon.com/images/I/71AvQd3VzqL._SL1500_.jpg'], category: 'Electronics', subcategory: 'Smartphones', brand: 'OnePlus', rating: 4.2, numReviews: 9876, stock: 60, seller: 'OnePlus India', isPrime: true, tags: ['smartphone', '5g', 'oneplus'] },
  { title: 'Havells Sylvania 1200mm Ceiling Fan', description: 'High performance ceiling fan with aerodynamic blades, 390 RPM, energy efficient motor', price: 1799, mrp: 2690, discount: 33, images: ['https://m.media-amazon.com/images/I/31axvsjYBjL.jpg'], category: 'Home & Kitchen', subcategory: 'Home Appliances', brand: 'Havells', rating: 4.2, numReviews: 18234, stock: 100, seller: 'Havells India', isPrime: true, tags: ['fan', 'ceiling-fan', 'havells'] },
  { title: 'Fastrack Analog Men\'s Watch', description: 'Stylish analog watch with quartz movement, water resistant, stainless steel case, leather strap', price: 1195, mrp: 1795, discount: 33, images: ['https://m.media-amazon.com/images/I/61cEfVzmJuL._UL1100_.jpg'], category: 'Fashion', subcategory: 'Watches', brand: 'Fastrack', rating: 4.0, numReviews: 12345, stock: 120, seller: 'Titan Company', isPrime: true, isDealOfDay: true, tags: ['watch', 'analog', 'fastrack'] },
  { title: 'Cadbury Celebrations Premium Assorted Gift Pack', description: 'Premium chocolate gift pack with assorted chocolates, perfect for gifting on festivals', price: 599, mrp: 720, discount: 17, images: ['https://m.media-amazon.com/images/I/81Jkp73HYLL._SL1500_.jpg'], category: 'Grocery', subcategory: 'Chocolates', brand: 'Cadbury', rating: 4.4, numReviews: 45678, stock: 500, seller: 'Mondelez India', isPrime: true, tags: ['chocolate', 'gift', 'cadbury'] },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding');

    await Product.deleteMany({});
    await User.deleteMany({});

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@amazon.in',
      password: 'admin123',
      role: 'admin'
    });

    // Create test user
    await User.create({
      name: 'Test User',
      email: 'user@amazon.in',
      password: 'user123',
      role: 'user',
      addresses: [{
        fullName: 'Test User',
        phone: '9876543210',
        addressLine1: '123 MG Road',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        isDefault: true
      }]
    });

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products and 2 users`);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
