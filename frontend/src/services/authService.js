import { apiRequest } from './api.js';

export const authService = {
  // ================= LOGIN =================
  login: async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (data.token) {
      localStorage.setItem('appleverse_token', data.token);
    }

    return data.user || data;
  },

  // ================= SIGNUP =================
  signup: async (name, email, password, role) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name,
        email,
        password,
        role,
      }),
    });

    if (data.token) {
      localStorage.setItem('appleverse_token', data.token);
    }

    return data.user || data;
  },

  // ================= REGISTER =================
  register: async (name, email, password, role) => {
    return authService.signup(
      name,
      email,
      password,
      role
    );
  },

  // ================= LOGOUT =================
  logout: () => {
    localStorage.removeItem('appleverse_token');
  },

  // ================= CURRENT USER =================
  getCurrentUser: async () => {
    return apiRequest('/auth/profile');
  },

  // ================= PROFILE =================
  getProfile: async () => {
    return apiRequest('/auth/profile');
  },

  // ================= UPDATE PROFILE =================
  updateProfile: async (userData) => {
    return apiRequest('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  // ================= ALL USERS =================
  getAllUsers: async () => {
    return apiRequest('/auth/users');
  },

  // ================= UPDATE USER ROLE =================
  updateUserRole: async (userId, role) => {
    return apiRequest(`/auth/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({
        role,
      }),
    });
  },
};