import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema({
  street: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  postalCode: { type: String, default: '' },
  country: { type: String, default: 'India' }
}, { _id: false });

const userSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    index: true,
    default: () => `usr-${randomUUID()}`
  },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  phone: { type: String, default: '' },
  address: { type: addressSchema, default: () => ({}) }
}, { timestamps: true, versionKey: false });

const UserDocument = mongoose.models.User || mongoose.model('User', userSchema);

const plain = (document) => {
  if (!document) return null;
  return document.toObject ? document.toObject() : document;
};

export class User {
  static async findById(id) {
    return plain(await UserDocument.findOne({ id }).lean());
  }

  static async findOne(query = {}) {
    if (query.email) {
      const user = await UserDocument.findOne({ email: String(query.email).toLowerCase() })
        .select('+password')
        .lean();
      return plain(user);
    }
    return null;
  }

  static async find() {
    return UserDocument.find().select('-password').sort({ createdAt: -1 }).lean();
  }

  static async create(userData) {
    const user = await UserDocument.create({
      ...userData,
      email: String(userData.email).toLowerCase().trim()
    });
    return plain(user);
  }

  static async findByIdAndUpdate(id, updates) {
    return plain(await UserDocument.findOneAndUpdate(
      { id },
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password').lean());
  }

  static async matchPassword(enteredPassword, storedHash) {
    return bcrypt.compare(enteredPassword, storedHash);
  }
}

export { UserDocument };
