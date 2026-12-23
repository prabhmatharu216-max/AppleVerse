import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Cpu,
  HardDrive,
  Layers,
  Share2,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  Zap,
  GitCompareArrows,
} from "lucide-react";

import { productService } from "../services/productService.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { Loader } from "../components/Loader.jsx";
import { formatINR, formatMonthlyINR } from "../utils/format.js";
import { getProductImages } from "../utils/productImages.js";

import "./ProductDetails.css";

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(0);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedStorage, setSelectedStorage] = useState("");
  const [selectedRam, setSelectedRam] = useState("");
  const [selectedProcessor, setSelectedProcessor] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [shared, setShared] = useState(false);

  const [compareAdded, setCompareAdded] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);

        const data = await productService.getProductById(id);

        if (!data) {
          setProduct(null);
          return;
        }

        setProduct(data);

        setSelectedColor(data.colors?.[0]?.name || "");
        setSelectedStorage(data.storageOptions?.[0] || "");
        setSelectedRam(data.ramOptions?.[0] || "");
        setSelectedProcessor(data.processorOptions?.[0] || "");

        try {
          const products = await productService.getProducts({
            category: data.category,
          });

          setRelatedProducts(
            products.filter((item) => item.id !== data.id).slice(0, 4),
          );
        } catch {
          setRelatedProducts([]);
        }
      } catch (error) {
        console.error("Error loading product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="product-loading">
        <Loader message="Loading product..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>Sorry, this product could not be found.</p>

        <Link to="/store" className="back-store-btn">
          <ArrowLeft size={16} />
          Back to Store
        </Link>
      </div>
    );
  }

  const images = getProductImages(product);
  const outOfStock = Number(product.stock) <= 0;

  const addProductToCart = () => {
    if (outOfStock) {
      return;
    }

    addToCart(product, quantity, {
      color: selectedColor,
      storage: selectedStorage,
      ram: selectedRam,
      processor: selectedProcessor,
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const handleBuyNow = () => {
    if (outOfStock) {
      return;
    }

    if (!user) {
      navigate(`/login?redirect=/product/${product.id}`);
      return;
    }

    addToCart(product, quantity, {
      color: selectedColor,
      storage: selectedStorage,
      ram: selectedRam,
      processor: selectedProcessor,
    });

    navigate("/checkout");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setShared(true);

      setTimeout(() => {
        setShared(false);
      }, 1500);
    } catch {
      console.log("Unable to copy link");
    }
  };

  const handleCompare = () => {
    try {
      const savedProducts = JSON.parse(
        localStorage.getItem("appleverse_compare") || "[]",
      );

      const alreadyAdded = savedProducts.some(
        (item) => String(item.id) === String(product.id),
      );

      if (alreadyAdded) {
        alert("This product is already in your comparison list.");
        return;
      }

      if (savedProducts.length >= 4) {
        alert("You can compare a maximum of 4 products.");
        return;
      }

      savedProducts.push(product);

      localStorage.setItem("appleverse_compare", JSON.stringify(savedProducts));

      setCompareAdded(true);
    } catch (error) {
      console.error("Comparison error:", error);
      alert("Unable to add product for comparison.");
    }
  };

  return (
    <div className="product-details-page">
      {/* Top Bar */}
      <div className="product-top-bar">
        <div className="product-container">
          <Link to="/store" className="back-store-link">
            <ArrowLeft size={16} />
            Back to Store
          </Link>
        </div>
      </div>

      {/* Product */}
      <main className="product-container">
        <div className="product-layout">
          {/* Left Side */}
          <div className="product-left">
            <div className="product-image-box">
              {images.length > 0 && (
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="main-product-image"
                />
              )}
            </div>

            {images.length > 1 && (
              <div className="product-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`thumbnail ${
                      activeImage === index ? "selected" : ""
                    }`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side */}
          <div className="product-right">
            <div className="product-category">{product.category}</div>

            <h1 className="product-title">{product.name}</h1>

            <p className="product-tagline">{product.tagline}</p>

            <div className="product-rating">
              <span className="rating-stars">
                <Star size={15} fill="#f5a623" color="#f5a623" />
                {product.rating || "—"}
              </span>

              <span className="review-count">
                ({product.numReviews || 0} reviews)
              </span>
            </div>

            <div className="product-price">{formatINR(product.price)}</div>

            {product.originalPrice && product.originalPrice > product.price && (
              <div className="original-price">
                {formatINR(product.originalPrice)}
              </div>
            )}

            <div className="monthly-price">
              or {formatMonthlyINR(product.price, 24)} for 24 months
            </div>

            {outOfStock && <div className="out-of-stock">Out of Stock</div>}

            <div className="product-line"></div>

            {/* Color */}
            {product.colors && product.colors.length > 0 && (
              <div className="option-section">
                <h3>
                  Color
                  {selectedColor && (
                    <span className="selected-option">: {selectedColor}</span>
                  )}
                </h3>

                <div className="option-list">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`option-button ${
                        selectedColor === color.name ? "selected" : ""
                      }`}
                      onClick={() => setSelectedColor(color.name)}
                    >
                      <span
                        className="color-circle"
                        style={{
                          backgroundColor: color.hex,
                        }}
                      ></span>

                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Storage */}
            {product.storageOptions && product.storageOptions.length > 0 && (
              <div className="option-section">
                <h3>
                  <HardDrive size={15} />
                  Storage
                </h3>

                <div className="option-list">
                  {product.storageOptions.map((storage) => (
                    <button
                      key={storage}
                      type="button"
                      className={`option-button ${
                        selectedStorage === storage ? "selected" : ""
                      }`}
                      onClick={() => setSelectedStorage(storage)}
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* RAM */}
            {product.ramOptions && product.ramOptions.length > 0 && (
              <div className="option-section">
                <h3>
                  <Layers size={15} />
                  RAM
                </h3>

                <div className="option-list">
                  {product.ramOptions.map((ram) => (
                    <button
                      key={ram}
                      type="button"
                      className={`option-button ${
                        selectedRam === ram ? "selected" : ""
                      }`}
                      onClick={() => setSelectedRam(ram)}
                    >
                      {ram}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Processor */}
            {product.processorOptions &&
              product.processorOptions.length > 0 && (
                <div className="option-section">
                  <h3>
                    <Cpu size={15} />
                    Processor
                  </h3>

                  <div className="option-list processor-list">
                    {product.processorOptions.map((processor) => (
                      <button
                        key={processor}
                        type="button"
                        className={`option-button processor-button ${
                          selectedProcessor === processor ? "selected" : ""
                        }`}
                        onClick={() => setSelectedProcessor(processor)}
                      >
                        {processor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            {/* Quantity */}
            <div className="option-section">
              <h3>Quantity</h3>

              <div className="quantity-box">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(
                      Math.min(Number(product.stock) || 1, quantity + 1),
                    )
                  }
                  disabled={quantity >= Number(product.stock)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="product-buttons">
              <button
                type="button"
                className={`add-cart-button ${added ? "added" : ""}`}
                onClick={addProductToCart}
                disabled={outOfStock}
              >
                {added ? (
                  <>
                    <Check size={17} />
                    Added
                  </>
                ) : (
                  <>Add to Cart</>
                )}
              </button>

              <button
                type="button"
                className="compare-product-button"
                onClick={handleCompare}
              >
                <GitCompareArrows size={17} />
                {compareAdded ? "Added to Compare" : "Add to Compare"}
              </button>

              <button
                type="button"
                className="buy-now-button"
                onClick={handleBuyNow}
                disabled={outOfStock}
              >
                Buy Now
              </button>
            </div>

            {!user && !outOfStock && (
              <p className="login-note">Sign in is required for Buy Now.</p>
            )}
          </div>
        </div>

        {/* Description */}
        <section className="product-description">
          <h2>About this product</h2>

          <p>{product.description}</p>
        </section>

        {/* Specifications */}
        {product.specifications &&
          Object.keys(product.specifications).length > 0 && (
            <section className="product-specifications">
              <h2>Specifications</h2>

              <div className="specifications-list">
                {Object.entries(product.specifications).map(([name, value]) => (
                  <div className="specification-row" key={name}>
                    <span className="specification-name">{name}</span>

                    <span className="specification-value">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2>You May Also Like</h2>

            <div className="related-products-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
