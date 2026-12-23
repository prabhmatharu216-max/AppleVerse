import dns from 'node:dns';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
dns.setServers(['8.8.8.8', '1.1.1.1']);


dotenv.config();

const seedAdminAccount = async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'AppleVerse Administrator' } = process.env;

  // Admin creation is opt-in. Never ship a shared default admin password.
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log('[AppleVerse] Admin bootstrap skipped. Set ADMIN_EMAIL and ADMIN_PASSWORD to create an admin account.');
    return;
  }

  const normalizedEmail = ADMIN_EMAIL.trim().toLowerCase();
  const existingAdmin = await User.findOne({ email: normalizedEmail });

  if (existingAdmin) {
    console.log(`[AppleVerse] Admin account already exists: ${normalizedEmail}`);
    return;
  }

  if (ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters long.');
  }

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await User.create({
    name: ADMIN_NAME,
    email: normalizedEmail,
    password: passwordHash,
    role: 'admin'
  });

  console.log(`[AppleVerse] Admin account created: ${normalizedEmail}`);
};

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing. Add your MongoDB Atlas connection string to backend/.env.');
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET is missing or too short. Use a random secret of at least 32 characters.');
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000
    });

    console.log(`[AppleVerse DB] Connected to MongoDB database: ${mongoose.connection.name}`);

    await Product.seedInitialProducts();
    await seedAdminAccount();

    return true;
  } catch (error) {
    console.error('[AppleVerse DB] Connection or initialization failed:', error.message);
    throw error;
  }
};
