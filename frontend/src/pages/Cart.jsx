import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatINR } from '../utils/format.js';
import './Cart.css';

export const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shipping,
    estimatedTax,
    total,
  } = useCart();

  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty-page app-container">
        <div className="cart-empty-box">
          <div className="empty-bag-icon">🛍️</div>

          <h2>Your AppleVerse Bag is empty.</h2>

          <p>
            Add some products to your cart and they will appear here.
          </p>

          <div className="empty-actions">
            <Link to="/store" className="btn-primary">
              Continue Shopping
            </Link>

            <Link to="/login" className="btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page-wrapper">
      <div className="app-container">

        <div className="cart-page-header">
          <h1 className="cart-title">Review your Bag.</h1>

          <p className="cart-shipping-notice">
            <Truck size={16} />
            Free standard delivery on eligible orders.
          </p>
        </div>

        <div className="cart-layout-grid">

          <div className="cart-items-column">
            <div className="cart-items-card">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="cart-item-row"
                >

                  <div className="cart-item-image-box">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  <div className="cart-item-details">

                    <div className="cart-item-main-info">
                      <Link
                        to={`/product/${item.productId}`}
                        className="cart-item-name"
                      >
                        {item.name}
                      </Link>

                      <span className="cart-item-unit-price">
                        {formatINR(item.price)}
                      </span>
                    </div>

                    <div className="cart-item-specs-pills">

                      {item.color && (
                        <span className="spec-pill">
                          Color: {item.color}
                        </span>
                      )}

                      {item.storage && (
                        <span className="spec-pill">
                          {item.storage}
                        </span>
                      )}

                      {item.ram && (
                        <span className="spec-pill">
                          {item.ram}
                        </span>
                      )}

                      {item.processor && (
                        <span className="spec-pill">
                          {item.processor}
                        </span>
                      )}

                    </div>

                    <div className="cart-item-actions-row">

                      <div className="cart-qty-picker">

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          className="qty-btn-sm"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="qty-val">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          className="qty-btn-sm"
                        >
                          <Plus size={14} />
                        </button>

                      </div>

                      <span className="item-line-total">
                        {formatINR(
                          item.price * item.quantity
                        )}
                      </span>

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="cart-remove-btn"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>

                    </div>

                  </div>
                </div>
              ))}

              <div className="cart-items-footer">

                <Link
                  to="/store"
                  className="continue-shopping-link"
                >
                  <ArrowLeft size={16} />
                  Continue Shopping
                </Link>

                <button
                  onClick={clearCart}
                  className="btn-danger"
                >
                  Clear Bag
                </button>

              </div>

            </div>
          </div>

          <div className="cart-summary-column">

            <div className="cart-summary-card">

              <h2 className="summary-title">
                Order Summary
              </h2>

              <div className="summary-line">
                <span>
                  Subtotal ({totalItems} items)
                </span>

                <span>
                  {formatINR(subtotal)}
                </span>
              </div>

              <div className="summary-line">
                <span>Shipping</span>

                <span>
                  {shipping === 0
                    ? 'FREE'
                    : formatINR(shipping)}
                </span>
              </div>

              <div className="summary-line">
                <span>GST / Tax</span>

                <span>
                  {formatINR(estimatedTax)}
                </span>
              </div>

              <div className="summary-divider" />

              <div className="summary-total-line">

                <span>Total</span>

                <span className="final-total-amount">
                  {formatINR(total)}
                </span>

              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="proceed-checkout-btn"
              >
                <span>
                  Proceed to Checkout
                </span>

                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};