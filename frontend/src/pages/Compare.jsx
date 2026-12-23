import './Compare.css';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GitCompareArrows,
  X,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

const STORAGE_KEY = 'appleverse_compare';
const MAX_COMPARE = 4;

const getProductId = (product) => product.id || product._id;

const formatPrice = (price) => {
  if (price === undefined || price === null) return 'Not available';

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(price));
};

const getProductImage = (product) => {
  if (typeof product.image === 'string') return product.image;
  if (typeof product.imageUrl === 'string') return product.imageUrl;
  if (typeof product.thumbnail === 'string') return product.thumbnail;
  if (Array.isArray(product.images) && product.images.length > 0) {
    return typeof product.images[0] === 'string'
      ? product.images[0]
      : product.images[0]?.url;
  }
  return '';
};

export const Compare = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );

      setProducts(Array.isArray(saved) ? saved : []);
    } catch (error) {
      console.error('Unable to load comparison products:', error);
      setProducts([]);
    }
  }, []);

  const saveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));
  };

  const removeProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => String(getProductId(product)) !== String(id)
    );

    saveProducts(updatedProducts);
  };

  const clearComparison = () => {
    saveProducts([]);
  };

  const specifications = [
    { label: 'Category', getValue: (p) => p.category },
    { label: 'Price', getValue: (p) => formatPrice(p.price) },
    { label: 'Original Price', getValue: (p) => formatPrice(p.originalPrice) },
    { label: 'Rating', getValue: (p) =>
      p.rating !== undefined ? `★ ${p.rating} / 5` : 'Not available'
    },
    { label: 'Number of Reviews', getValue: (p) => p.numReviews ?? 'Not available' },
    { label: 'Stock', getValue: (p) =>
      p.stock > 0 ? `${p.stock} available` : 'Out of stock'
    },
    { label: 'Description', getValue: (p) => p.description },
    {
  label: 'Available Colours',
  getValue: (p) =>
    Array.isArray(p.colors)
      ? p.colors
          .map(color =>
            typeof color === 'object'
              ? color?.name
              : color
          )
          .filter(Boolean)
          .join(', ')
      : p.colors
},
    { label: 'Storage Options', getValue: (p) =>
      Array.isArray(p.storageOptions)
        ? p.storageOptions.join(', ')
        : p.storageOptions
    },
    { label: 'RAM Options', getValue: (p) =>
      Array.isArray(p.ramOptions)
        ? p.ramOptions.join(', ')
        : p.ramOptions
    },
    { label: 'Processor Options', getValue: (p) =>
      Array.isArray(p.processorOptions)
        ? p.processorOptions.join(', ')
        : p.processorOptions
    }
  ];

  // Collect specification keys from all selected products.
  const extraSpecificationKeys = [
    ...new Set(
      products.flatMap((product) =>
        product.specifications &&
        typeof product.specifications === 'object'
          ? Object.keys(product.specifications)
          : []
      )
    )
  ];

  const allRows = [
    ...specifications,
    ...extraSpecificationKeys.map((key) => ({
      label: key.replace(/([A-Z])/g, ' $1'),
      getValue: (product) => product.specifications?.[key]
    }))
  ];

  const displayValue = (value) => {
    if (value === undefined || value === null || value === '') {
      return 'Not available';
    }

    if (Array.isArray(value)) return value.join(', ');

    if (typeof value === 'object') return JSON.stringify(value);

    return String(value);
  };

  return (
    <div className="compare-page">
      <div className="compare-container">

        <div className="compare-heading">
          <span className="compare-eyebrow">
            APPLEVERSE PRODUCT TOOLS
          </span>

          <h1>Compare Products</h1>

          <p>
            Compare features, specifications and prices
            before making your decision.
          </p>
        </div>

        <div className="compare-top-actions">
          <Link to="/store" className="compare-back-link">
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>

          {products.length > 0 && (
            <button
              className="compare-clear-button"
              onClick={clearComparison}
              type="button"
            >
              <Trash2 size={16} />
              Clear Comparison
            </button>
          )}
        </div>

        {products.length === 0 ? (
          <div className="compare-empty">
            <div className="compare-empty-icon">
              <GitCompareArrows size={38} />
            </div>

            <h2>No Products to Compare</h2>

            <p>
              Add products from the store to compare
              their prices and specifications here.
            </p>

            <Link to="/store" className="btn-primary">
              <ShoppingBag size={18} />
              Explore Products
            </Link>
          </div>
        ) : (
          <>
            <div className="compare-count">
              <CheckCircle2 size={18} />
              {products.length} of {MAX_COMPARE} products selected
            </div>

            <div className="compare-table-wrapper">
              <table
  className="compare-table"
  style={{
    '--compare-columns': Math.min(
      products.length + 1,
      MAX_COMPARE
    )
  }}
>
                <thead>
                  <tr>
                    <th className="compare-label-cell">
                      Product Details
                    </th>

                    {products.map((product) => {
                      const id = getProductId(product);
                      const image = getProductImage(product);

                      return (
                        <th key={id} className="compare-product-cell">
                          <button
                            className="compare-remove-button"
                            type="button"
                            onClick={() => removeProduct(id)}
                            aria-label={`Remove ${product.name}`}
                            title="Remove product"
                          >
                            <X size={17} />
                          </button>

                          <div className="compare-product-image">
                            {image ? (
                              <img
                                src={image}
                                alt={product.name}
                              />
                            ) : (
                              <ShoppingBag size={42} />
                            )}
                          </div>

                          <h3>{product.name}</h3>

                          <Link
                            to={`/product/${id}`}
                            className="compare-view-link"
                          >
                            View Product
                          </Link>
                        </th>
                      );
                    })}

                    {products.length < MAX_COMPARE && (
                      <th className="compare-add-cell">
                        <Link to="/store" className="compare-add-link">
                          <span>+</span>
                          Add Product
                        </Link>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {allRows.map((row) => (
                    <tr key={row.label}>
                      <th>{row.label}</th>

                      {products.map((product) => (
                        <td key={getProductId(product)}>
                          {displayValue(row.getValue(product))}
                        </td>
                      ))}

                      {products.length < MAX_COMPARE && (
                        <td className="compare-placeholder">—</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="compare-bottom-note">
              You can compare up to four products at a time.
            </div>
          </>
        )}
      </div>
    </div>
  );
};
