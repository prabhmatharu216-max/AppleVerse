import { Product } from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const { category, search, featured } = req.query;

    const filters = {};

    if (category && category !== "All") {
      filters.category = category;
    }

    if (search) {
      filters.search = search;
    }

    if (featured !== undefined) {
      filters.featured = featured === "true";
    }

    const products = await Product.find(filters);

    res.status(200).json(products);
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: error.message || "Error fetching products"
    });
  }
};


// ==========================================
// SEARCH PRODUCTS
// GET /api/products/search?q=iphone
// ==========================================
export const searchProducts = async (req, res) => {
  try {
    const query = req.query.q || "";

    const products = await Product.find({
      search: query
    });

    res.status(200).json(products);
  } catch (error) {
    console.error("Search products error:", error);

    res.status(500).json({
      message: error.message || "Error searching products"
    });
  }
};


// ==========================================
// GET SINGLE PRODUCT
// GET /api/products/:id
// ==========================================
export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Get product by ID error:", error);

    res.status(500).json({
      message: error.message || "Error fetching product"
    });
  }
};


// ==========================================
// CREATE PRODUCT
// POST /api/products
// ==========================================
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      originalPrice,
      tagline,
      description,
      image,
      images,
      colors,
      storageOptions,
      ramOptions,
      processorOptions,
      specifications,
      stock,
      rating,
      numReviews,
      featured,
      id,
      slug
    } = req.body;

    // Required fields
    if (
      !name ||
      !category ||
      price === undefined ||
      !description ||
      !image
    ) {
      return res.status(400).json({
        message:
          "Please provide required product fields (name, category, price, description, image)"
      });
    }

    const createdProduct = await Product.create({
      id,
      slug,

      name,

      category,

      price: Number(price),

      originalPrice:
        originalPrice !== undefined
          ? Number(originalPrice)
          : undefined,

      tagline:
        tagline || `${name} - Designed by Apple`,

      description,

      image,

      images:
        Array.isArray(images) && images.length > 0
          ? images
          : [image],

      colors:
        Array.isArray(colors) && colors.length > 0
          ? colors
          : [
              {
                name: "Default",
                hex: "#000000"
              }
            ],

      storageOptions:
        Array.isArray(storageOptions) && storageOptions.length > 0
          ? storageOptions
          : ["128GB", "256GB", "512GB"],

      ramOptions,

      processorOptions,

      specifications:
        specifications || {},

      stock:
        stock !== undefined
          ? Number(stock)
          : 20,

      rating:
        rating !== undefined
          ? Number(rating)
          : 5.0,

      numReviews:
        numReviews !== undefined
          ? Number(numReviews)
          : 0,

      featured:
        featured === true ||
        featured === "true"
    });

    res.status(201).json(createdProduct);
  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).json({
      message: error.message || "Error creating product"
    });
  }
};


// ==========================================
// UPDATE PRODUCT
// PUT /api/products/:id
// ==========================================
export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      req.body
    );

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("Update product error:", error);

    res.status(500).json({
      message: error.message || "Error updating product"
    });
  }
};


// ==========================================
// DELETE PRODUCT
// DELETE /api/products/:id
// ==========================================
export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product could not be deleted"
      });
    }

    res.status(200).json({
      message: "Product removed successfully"
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      message: error.message || "Error deleting product"
    });
  }
};