import { apiRequest } from './api.js';

export const orderService = {
  createOrder: async (orderData) => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getMyOrders: async () => {
    return apiRequest('/orders/my-orders');
  },

  getOrderById: async (id) => {
    return apiRequest(`/orders/${id}`);
  },

  getAllOrders: async () => {
    return apiRequest('/orders');
  },

  updateOrderStatus: async (id, status) => {
    return apiRequest(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};
