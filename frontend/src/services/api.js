const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`;

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("appleverse_token");

  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      const text = await response.text();

      throw new Error(
        `API returned an invalid response. Expected JSON but received: ${text.substring(0, 100)}`
      );
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Something went wrong with the API request"
      );
    }

    return data;
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
};