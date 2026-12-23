import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import {
  sendOrderConfirmationEmail,
  sendOrderStatusEmail
} from '../services/notificationService.js';

const ALLOWED_PAYMENT_METHODS = ['Apple Pay', 'Credit Card', 'Cash on Delivery'];
const SHIPPING_FREE_THRESHOLD = 5000;
const FLAT_SHIPPING_PRICE = 500;
const TAX_RATE = 0.18;

// @desc Create an order using server-side product prices
// @route POST /api/orders
// @access Private
export const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({ message: 'Your order must contain at least one product.' });
    }

    if (orderItems.length > 20) {
      return res.status(400).json({ message: 'An order cannot contain more than 20 different products.' });
    }

    const requiredAddressFields = ['fullName', 'street', 'city', 'postalCode', 'phone'];
    if (!shippingAddress || requiredAddressFields.some((field) => !String(shippingAddress[field] || '').trim())) {
      return res.status(400).json({ message: 'Please provide a complete shipping address and phone number.' });
    }

    if (!ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
      return res.status(400).json({ message: 'Please select a valid payment method.' });
    }

    const verifiedOrderItems = [];

    for (const requestedItem of orderItems) {
      const productId = String(requestedItem.product || requestedItem.productId || '');
      const quantity = Number(requestedItem.quantity);

      if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return res.status(400).json({ message: 'Each product must have a valid ID and quantity between 1 and 10.' });
      }

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${productId}` });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `${product.name} has only ${product.stock} item(s) available.`
        });
      }

      verifiedOrderItems.push({
        product: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
        selectedColor: requestedItem.selectedColor || '',
        selectedStorage: requestedItem.selectedStorage || '',
        selectedRam: requestedItem.selectedRam || '',
        selectedProcessor: requestedItem.selectedProcessor || ''
      });
    }

    const itemsPrice = verifiedOrderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingPrice = itemsPrice > SHIPPING_FREE_THRESHOLD ? 0 : FLAT_SHIPPING_PRICE;
    const taxPrice = Math.round(itemsPrice * TAX_RATE);
    const totalPrice = itemsPrice + shippingPrice + taxPrice;

    const order = await Order.create({
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email
      },
      orderItems: verifiedOrderItems,
      shippingAddress: {
        fullName: String(shippingAddress.fullName).trim(),
        street: String(shippingAddress.street).trim(),
        city: String(shippingAddress.city).trim(),
        state: String(shippingAddress.state || '').trim(),
        postalCode: String(shippingAddress.postalCode).trim(),
        country: String(shippingAddress.country || 'India').trim(),
        phone: String(shippingAddress.phone).trim()
      },
      paymentMethod,
      paymentStatus: 'Pending',
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
      orderStatus: 'Pending',
      isPaid: false,
      paidAt: null,
      isDelivered: false
    });
    // Send order confirmation email
void sendOrderConfirmationEmail(order).catch(error => {
  console.error('[Order Confirmation Email]', error.message);
});

    return res.status(201).json(order);
  } catch (error) {
    console.error('[Orders] Order creation failed:', error);
    return res.status(500).json({ message: error.message || 'Error placing order.' });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findByUserId(req.user.id);
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Error fetching user orders.' });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Error fetching all orders.' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: 'Order not found.' });

    if (req.user.role !== 'admin' && order.user?.id !== req.user.id) {
      return res.status(403).json({ message: 'You can only view your own orders.' });
    }

    return res.json(order);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Error retrieving order.' });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = [
      'Pending',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled'
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Choose: ${validStatuses.join(', ')}.`
      });
    }

    const existingOrder = await Order.findById(req.params.id);

    if (!existingOrder) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    // Avoid sending duplicate emails for unchanged status
    if (existingOrder.orderStatus === status) {
      return res.json(existingOrder);
    }

    const updatedOrder = await Order.findByIdAndUpdateStatus(
      req.params.id,
      status
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    // Send automated status notification
    void sendOrderStatusEmail(updatedOrder).catch(error => {
      console.error('[Order Status Email]', error.message);
    });

    return res.json(updatedOrder);

  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Error updating order status.'
    });
  }
};
