
import { sendEmail } from './emailService.js';

import {
  welcomeTemplate,
  orderConfirmationTemplate,
  orderStatusTemplate
} from '../templates/emailTemplates.js';

export const sendWelcomeEmail = async (user) => {
  return sendEmail({
    to: user.email,
    subject: 'Welcome to AppleVerse!',
    html: welcomeTemplate(user),
    text: `Welcome ${user.name}! Your AppleVerse account has been created successfully.`
  });
};

export const sendOrderConfirmationEmail = async (order) => {
  return sendEmail({
    to: order.user.email,
    subject: 'AppleVerse - Order Received',
    html: orderConfirmationTemplate(order),
    text: `Your AppleVerse order has been received. Order ID: ${order.id || order._id}.`
  });
};

export const sendOrderStatusEmail = async (order) => {
  return sendEmail({
    to: order.user.email,
    subject: `AppleVerse - Order ${order.orderStatus}`,
    html: orderStatusTemplate(order),
    text: `Your order ${order.id || order._id} is now ${order.orderStatus}.`
  });
};
