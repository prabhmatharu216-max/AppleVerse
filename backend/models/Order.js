import mongoose from 'mongoose';
import { randomBytes } from 'node:crypto';

const orderItemSchema = new mongoose.Schema({
  product: { type: String, required: true },
  name: { type: String, required: true },
  image: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1 },
  selectedColor: { type: String, default: '' },
  selectedStorage: { type: String, default: '' },
  selectedRam: { type: String, default: '' },
  selectedProcessor: { type: String, default: '' }
}, { _id: false });

const orderUserSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true }
}, { _id: false });

const shippingAddressSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, default: '' },
  postalCode: { type: String, required: true },
  country: { type: String, default: 'India' },
  phone: { type: String, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    index: true,
    default: () => `ord-${Date.now()}-${randomBytes(3).toString('hex')}`
  },
  user: { type: orderUserSchema, required: true },
  orderItems: { type: [orderItemSchema], required: true, validate: [(items) => items.length > 0, 'An order must contain at least one item'] },
  shippingAddress: { type: shippingAddressSchema, required: true },
  paymentMethod: { type: String, enum: ['Apple Pay', 'Credit Card', 'Cash on Delivery'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed', 'Refunded'], default: 'Pending' },
  itemsPrice: { type: Number, required: true, min: 0 },
  shippingPrice: { type: Number, required: true, min: 0 },
  taxPrice: { type: Number, required: true, min: 0 },
  totalPrice: { type: Number, required: true, min: 0 },
  orderStatus: { type: String, enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Pending' },
  isPaid: { type: Boolean, default: false },
  paidAt: { type: Date, default: null },
  isDelivered: { type: Boolean, default: false },
  deliveredAt: { type: Date, default: null }
}, { timestamps: true, versionKey: false });

const OrderDocument = mongoose.models.Order || mongoose.model('Order', orderSchema);

export class Order {
  static async find() {
    return OrderDocument.find().sort({ createdAt: -1 }).lean();
  }

  static async findByUserId(userId) {
    return OrderDocument.find({ 'user.id': userId }).sort({ createdAt: -1 }).lean();
  }

  static async findById(id) {
    return OrderDocument.findOne({ id: String(id) }).lean();
  }

  static async create(orderData) {
    const order = await OrderDocument.create(orderData);
    return order.toObject();
  }

  static async findByIdAndUpdateStatus(id, status) {
    const updates = { orderStatus: status };
    if (status === 'Delivered') {
      updates.isDelivered = true;
      updates.deliveredAt = new Date();
    } else {
      updates.isDelivered = false;
      updates.deliveredAt = null;
    }

    return OrderDocument.findOneAndUpdate(
      { id: String(id) },
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();
  }
}

export { OrderDocument };
