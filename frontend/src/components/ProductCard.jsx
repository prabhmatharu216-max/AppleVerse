import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';
import { formatINR, formatMonthlyINR } from '../utils/format.js';
import { getProductImage } from '../utils/productImages.js';

import './ProductCard.css';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [added, setAdded] = useState(false);

  const image = getProductImage(product);
  const outOfStock = Number(product.stock) <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (outOfStock) {
      return;
    }

    addToCart(product, 1, {
      storage: product.storageOptions?.[0],
      ram: product.ramOptions?.[0],
      processor: product.processorOptions?.[0]
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <article className="apple-product-card">

      <div className="card-media-wrapper">

        <Link
          to={`/product/${product.id}`}
          className="card-image-link"
        >
          <div className="card-image-frame">
            <img
              src={image}
              alt={product.name}
              className={`card-image card-image-${product.id}`}
            />
          </div>

          {product.badge && (
            <span
              className={`card-badge ${
                product.badge.toLowerCase().includes('new')
                  ? 'badge-new'
                  : product.badge.toLowerCase().includes('apple')
                    ? 'badge-ai'
                    : 'badge-default'
              }`}
            >
              {product.badge}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`card-quick-add-btn ${
            added ? 'added' : ''
          }`}
          disabled={outOfStock}
        >
          {added ? (
            <Check size={15} />
          ) : (
            <ShoppingBag size={15} />
          )}

          <span>
            {added
              ? 'Added'
              : outOfStock
                ? 'Out of Stock'
                : 'Add to Bag'}
          </span>
        </button>

      </div>

      <div className="card-body">

        <div className="card-category-label">
          {product.category}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="card-title-link"
        >
          <h3 className="card-title">
            {product.name}
          </h3>
        </Link>

        <p className="card-tagline">
          {product.tagline ||
            (product.description
              ? product.description.slice(0, 75) + '...'
              : '')}
        </p>

        <div className="card-footer">

          <div className="card-price-group">
            <span className="card-price">
              {formatINR(product.price)}
            </span>

            <span className="card-monthly">
              or {formatMonthlyINR(product.price, 24)}
            </span>
          </div>

          <button
            type="button"
            className="card-view-details-btn"
            onClick={() =>
              navigate(`/product/${product.id}`)
            }
          >
            Buy
          </button>

        </div>

      </div>
    </article>
  );
};