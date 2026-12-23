import { apiRequest } from "./api.js";

export const productService = {
  getProducts: async (params = {}) => {
    const query = new URLSearchParams();

    if (params.category) {
      query.append("category", params.category);
    }

    if (params.featured) {
      query.append("featured", "true");
    }

    if (params.search) {
      query.append("search", params.search);
    }

    const queryString = query.toString()
      ? `?${query.toString()}`
      : "";

    return apiRequest(`/products${queryString}`);
  },

  getProductById: async (id) => {
    return apiRequest(`/products/${id}`);
  },

  createProduct: async (productData) => {
    return apiRequest("/products", {
      method: "POST",
      body: JSON.stringify(productData),
    });
  },

  updateProduct: async (id, productData) => {
    return apiRequest(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(productData),
    });
  },

  deleteProduct: async (id) => {
    return apiRequest(`/products/${id}`, {
      method: "DELETE",
    });
  },
};