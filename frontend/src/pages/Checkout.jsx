import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote
} from 'lucide-react';

import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { orderService } from '../services/orderService.js';
import { formatINR } from '../utils/format.js';

import './Checkout.css';

export const Checkout = () => {
  const {
    cartItems,
    subtotal,
    shipping,
    estimatedTax,
    total,
    clearCart
  } = useCart();

  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [state, setState] = useState(user?.address?.state || '');
  const [postalCode, setPostalCode] = useState(
    user?.address?.postalCode || ''
  );
  const [country, setCountry] = useState(
    user?.address?.country || 'India'
  );

  const [paymentMethod, setPaymentMethod] = useState('Apple Pay');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', {
        replace: true,
        state: {
          from: {
            pathname: '/checkout'
          }
        }
      });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setStreet(user.address?.street || '');
      setCity(user.address?.city || '');
      setState(user.address?.state || '');
      setPostalCode(user.address?.postalCode || '');
      setCountry(user.address?.country || 'India');
    }
  }, [user]);

  if (authLoading || !user) {
    return (
      <div className="checkout-page-wrapper">
        <div className="app-container">
          <div className="checkout-empty-state">
            <h2>Checking your account...</h2>
            <p>Please wait while we prepare your checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty-state app-container">
        <h2>No items to checkout</h2>
        <p>Your bag is empty. Add some products before checking out.</p>

        <Link
          to="/store"
          className="btn-primary"
          style={{ marginTop: '20px' }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!fullName || !email || !phone || !street || !city || !postalCode) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const orderItems = cartItems.map((item) => ({
        product: item.productId,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
        selectedColor: item.color,
        selectedStorage: item.storage,
        selectedRam: item.ram
      }));

      const order = await orderService.createOrder({
        orderItems,

        shippingAddress: {
          fullName,
          street,
          city,
          state,
          postalCode,
          country,
          phone
        },

        email,
        paymentMethod,

        itemsPrice: subtotal,
        shippingPrice: shipping,
        taxPrice: estimatedTax,
        totalPrice: total
      });

      clearCart();
      navigate(`/order-confirmation/${order.id}`);

    } catch (error) {
      console.error('Order placement error:', error);
      setError(error.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page-wrapper">
      <div className="app-container">

        <div className="checkout-nav-bar">
          <Link to="/cart" className="checkout-back-link">
            <ArrowLeft size={16} />
            Return to Bag
          </Link>

          <span className="checkout-secure-badge">
            <ShieldCheck size={16} />
            Secure Checkout
          </span>
        </div>

        <h1 className="checkout-page-title">
          Checkout
        </h1>

        {error && (
          <div className="alert-error">
            {error}
          </div>
        )}

        <form
          onSubmit={handlePlaceOrder}
          className="checkout-layout-grid"
        >

          <div className="checkout-form-column">

            <div className="checkout-card-section">
              <h2 className="section-step-title">
                1. Customer Information
              </h2>

              <div className="form-two-col">

                <div className="form-group">
                  <label className="form-label">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    placeholder="Enter your email"
                  />
                </div>

              </div>

              <div className="form-group">
                <label className="form-label">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="checkout-card-section">
              <h2 className="section-step-title">
                2. Shipping Address
              </h2>

              <div className="form-group">
                <label className="form-label">
                  Street Address *
                </label>

                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="form-input"
                  placeholder="Enter your address"
                />
              </div>

              <div className="form-three-col">

                <div className="form-group">
                  <label className="form-label">
                    City *
                  </label>

                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="form-input"
                    placeholder="City"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    State *
                  </label>

                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="form-input"
                    placeholder="State"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    PIN Code *
                  </label>

                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="form-input"
                    placeholder="PIN Code"
                  />
                </div>

              </div>

              <div className="form-group">
                <label className="form-label">
                  Country *
                </label>

                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="form-select"
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Germany">Germany</option>
                  <option value="Singapore">Singapore</option>
                  <option value="United Arab Emirates">
                    United Arab Emirates
                  </option>
                </select>
              </div>
            </div>

            <div className="checkout-card-section">
              <h2 className="section-step-title">
                3. Payment Method
              </h2>

              <div className="payment-options-grid">

                <label
                  className={`payment-option-card ${
                    paymentMethod === 'Apple Pay' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Apple Pay"
                    checked={paymentMethod === 'Apple Pay'}
                    onChange={() => setPaymentMethod('Apple Pay')}
                  />

                  <Smartphone
                    size={22}
                    className="payment-opt-icon"
                  />

                  <div className="payment-opt-info">
                    <strong>Apple Pay / UPI</strong>
                    <span>Quick and easy payment</span>
                  </div>
                </label>

                <label
                  className={`payment-option-card ${
                    paymentMethod === 'Credit Card' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Credit Card"
                    checked={paymentMethod === 'Credit Card'}
                    onChange={() => setPaymentMethod('Credit Card')}
                  />

                  <CreditCard
                    size={22}
                    className="payment-opt-icon"
                  />

                  <div className="payment-opt-info">
                    <strong>Credit / Debit Card</strong>
                    <span>Pay using your card</span>
                  </div>
                </label>

                <label
                  className={`payment-option-card ${
                    paymentMethod === 'Cash on Delivery'
                      ? 'selected'
                      : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={() =>
                      setPaymentMethod('Cash on Delivery')
                    }
                  />

                  <Banknote
                    size={22}
                    className="payment-opt-icon"
                  />

                  <div className="payment-opt-info">
                    <strong>Cash on Delivery</strong>
                    <span>Pay when your order arrives</span>
                  </div>
                </label>

              </div>
            </div>

          </div>

          <div className="checkout-summary-column">

            <div className="checkout-summary-card">

              <h3 className="summary-section-title">
                Order Summary
              </h3>

              <div className="checkout-items-preview-list">

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="checkout-preview-item"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="item-thumb"
                    />

                    <div className="item-meta">
                      <p className="item-meta-name">
                        {item.name}
                      </p>

                      <p className="item-meta-specs">
                        Qty: {item.quantity}
                        {item.color ? ` • ${item.color}` : ''}
                        {item.storage ? ` • ${item.storage}` : ''}
                      </p>
                    </div>

                    <span className="item-meta-price">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}

              </div>

              <div className="summary-divider" />

              <div className="summary-line">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>

              <div className="summary-line">
                <span>Shipping</span>

                <span>
                  {shipping === 0 ? (
                    <strong style={{ color: 'var(--accent-green)' }}>
                      FREE
                    </strong>
                  ) : (
                    formatINR(shipping)
                  )}
                </span>
              </div>

              <div className="summary-line">
                <span>GST / Tax</span>
                <span>{formatINR(estimatedTax)}</span>
              </div>

              <div className="summary-divider" />

              <div className="summary-total-line">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`place-order-action-btn ${
                  paymentMethod === 'Apple Pay'
                    ? 'apple-pay-mode'
                    : paymentMethod === 'Credit Card'
                    ? 'card-mode'
                    : 'cod-mode'
                } ${loading ? 'loading' : ''}`}
              >
                {loading ? (
                  <div className="btn-spinner-row">
                    <span className="btn-spinner" />
                    <span>Placing Order...</span>
                  </div>
                ) : paymentMethod === 'Apple Pay' ? (
                  <span>
                    Pay {formatINR(total)}
                  </span>
                ) : paymentMethod === 'Credit Card' ? (
                  <span>
                    Pay {formatINR(total)} with Card
                  </span>
                ) : (
                  <span>
                    Confirm Order - {formatINR(total)}
                  </span>
                )}
              </button>

              <p className="order-disclaimer-note">
                This is a demo checkout. Your order will be saved
                in your AppleVerse account.
              </p>

            </div>
          </div>

        </form>
      </div>
    </div>
  );
};