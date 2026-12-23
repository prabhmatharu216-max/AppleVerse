import express from 'express';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus
} from '../controllers/orderController.js';

import { protect, optionalAuth } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Create order
router.post('/', protect, createOrder);

// Get logged-in user's orders
router.get('/my-orders', protect, getMyOrders);

// Get all orders - Admin only
router.get('/', protect, adminOnly, getAllOrders);

// Get a specific order
router.get('/:id', protect, getOrderById);

// Update order status - Admin only
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

export default router;