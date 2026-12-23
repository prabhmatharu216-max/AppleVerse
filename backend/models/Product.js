import mongoose from 'mongoose';
import { initialProducts } from '../data/products.js';

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, default: '#000000' }
}, { _id: false });

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  slug: { type: String, index: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  tagline: { type: String, default: '' },
  description: { type: String, required: true },
  image: { type: String, required: true },
  images: { type: [String], default: [] },
  colors: { type: [colorSchema], default: [] },
  storageOptions: { type: [String], default: [] },
  ramOptions: { type: [String], default: [] },
  processorOptions: { type: [String], default: [] },
  specifications: { type: mongoose.Schema.Types.Mixed, default: {} },
  stock: { type: Number, default: 0, min: 0 },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  numReviews: { type: Number, default: 0, min: 0 },
  featured: { type: Boolean, default: false },
  isHero: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

const ProductDocument = mongoose.models.Product || mongoose.model('Product', productSchema);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class Product {
  static async find(filters = {}) {
    const query = {};
    if (filters.category && filters.category !== 'All') {
      query.category = new RegExp(`^${escapeRegex(String(filters.category))}$`, 'i');
    }
    if (filters.featured !== undefined) query.featured = filters.featured;
    if (filters.search) {
      const search = new RegExp(escapeRegex(String(filters.search).trim()), 'i');
      query.$or = [
        { name: search },
        { category: search },
        { tagline: search },
        { description: search }
      ];
    }
    return ProductDocument.find(query).sort({ createdAt: -1 }).lean();
  }

  static async findById(id) {
    return ProductDocument.findOne({ id: String(id) }).lean();
  }

  static async findOne(query = {}) {
    if (query.id) return Product.findById(query.id);
    if (query.slug) return ProductDocument.findOne({ slug: query.slug }).lean();
    return null;
  }

  static async create(productData) {
    const generatedId = productData.id || `${String(productData.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-6)}`;

    const product = await ProductDocument.create({
      ...productData,
      id: generatedId,
      images: productData.images?.length ? productData.images : [productData.image]
    });
    return product.toObject();
  }

  static async findByIdAndUpdate(id, updates) {
    const safeUpdates = { ...updates };
    delete safeUpdates._id;
    delete safeUpdates.id;
    return ProductDocument.findOneAndUpdate(
      { id: String(id) },
      { $set: safeUpdates },
      { new: true, runValidators: true }
    ).lean();
  }

  static async findByIdAndDelete(id) {
    return ProductDocument.findOneAndDelete({ id: String(id) }).lean();
  }

  static async seedInitialProducts() {
    const existingCount = await ProductDocument.countDocuments();
    if (existingCount > 0) {
      console.log(`[AppleVerse] Product seed skipped; ${existingCount} products already exist.`);
      return { inserted: 0, existing: existingCount };
    }

    const products = initialProducts.map((product) => ({
      ...product,
      id: String(product.id),
      slug: product.slug || String(product.id)
    }));

    const inserted = await ProductDocument.insertMany(products, { ordered: true });
    console.log(`[AppleVerse] Seeded ${inserted.length} catalogue products.`);
    return { inserted: inserted.length, existing: 0 };
  }
}

export { ProductDocument };
