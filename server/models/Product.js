const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  mrp: { type: Number, required: true, min: 0 },
  discount: { type: Number, default: 0 },
  images: [{ type: String }],
  category: { type: String, required: true, index: true },
  subcategory: { type: String, default: '' },
  brand: { type: String, required: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  numReviews: { type: Number, default: 0 },
  reviews: [reviewSchema],
  stock: { type: Number, required: true, default: 0 },
  seller: { type: String, default: 'Amazon' },
  isPrime: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isDealOfDay: { type: Boolean, default: false },
  tags: [{ type: String }],
  specifications: { type: Map, of: String }
}, { timestamps: true });

// Virtual for discount percentage
productSchema.virtual('discountPercent').get(function() {
  if (this.mrp > 0) {
    return Math.round(((this.mrp - this.price) / this.mrp) * 100);
  }
  return 0;
});

// Ensure virtuals are included in JSON
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

// Text index for search
productSchema.index({ title: 'text', description: 'text', brand: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
