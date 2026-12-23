import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { sendWelcomeEmail } from '../services/notificationService.js';

const generateToken = (id) => jwt.sign(
  { id },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
);

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone || '',
  address: user.address || {},
  createdAt: user.createdAt
});

// @desc Register a new customer account
// @route POST /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Please provide name, email and password.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });

    if (userExists) {
      return res.status(409).json({ message: 'A user with this email address already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: passwordHash,
      role: 'user'
    });

    // Send welcome email without blocking registration
void sendWelcomeEmail(user).catch(error => {
  console.error('[Welcome Email]', error.message);
});

    return res.status(201).json({
      ...publicUser(user),
      token: generateToken(user.id)
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }
    console.error('[Auth] Registration failed:', error);
    return res.status(500).json({ message: 'Error registering user.' });
  }
};

// @desc Authenticate customer or administrator
// @route POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ message: 'Please provide email and password.' });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user || !(await User.matchPassword(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.json({
      ...publicUser(user),
      token: generateToken(user.id)
    });
  } catch (error) {
    console.error('[Auth] Login failed:', error);
    return res.status(500).json({ message: 'Error logging in.' });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User profile not found.' });
    return res.json(publicUser(user));
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching user profile.' });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = String(name).trim();
    if (phone !== undefined) updates.phone = String(phone).trim();
    if (address !== undefined) updates.address = address;

    const updatedUser = await User.findByIdAndUpdate(req.user.id, updates);
    if (!updatedUser) return res.status(404).json({ message: 'User not found.' });

    return res.json(publicUser(updatedUser));
  } catch (error) {
    return res.status(400).json({ message: error.message || 'Error updating profile.' });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.json(users.map(publicUser));
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving users.' });
  }
};
