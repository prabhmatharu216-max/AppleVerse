import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  ArrowRight,
  MapPin,
  CreditCard,
  Truck
} from 'lucide-react';

import { orderService } from '../services/orderService.js';
import { Loader } from '../components/Loader.jsx';
import { formatINR } from '../utils/format.js';

import './OrderConfirmation.css';

export const OrderConfirmation = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (error) {
        setError(error.message || 'Unable to find the order.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadOrder();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="order-conf-loading-screen">
        <Loader message="Loading order details..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-conf-error-wrapper app-container">
        <div className="order-conf-card">
          <h2>Order Not Found</h2>

          <p>
            {error || 'We could not find this order.'}
          </p>

          <Link
            to="/store"
            className="hero-btn-primary"
            style={{ marginTop: 20 }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const status = order.orderStatus || order.status || 'Processing';

  const orderDate = new Date(
    order.createdAt
  ).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="order-confirmation-page">

      <div className="app-container order-confirmation-container">

        <div className="order-hero-banner">

          <div className="order-success-icon-badge">
            <CheckCircle2
              size={36}
              className="success-check-svg"
            />
          </div>

          <h1 className="order-main-heading">
            Thank you for your order!
          </h1>

          <p className="order-main-subtext">
            Your order has been placed successfully.
          </p>

          <div className="order-meta-chips-bar">

            <div className="meta-chip">
              <span className="chip-label">
                Order Number:
              </span>

              <span className="chip-value">
                #{order.id}
              </span>
            </div>

            <div className="meta-chip">
              <span className="chip-label">
                Order Date:
              </span>

              <span className="chip-value">
                {orderDate}
              </span>
            </div>

            <div className="meta-chip highlight">
              <span className="chip-label">
                Status:
              </span>

              <span className="chip-status-live">
                <span className="status-dot" />
                {status}
              </span>
            </div>

          </div>

        </div>

        <div className="delivery-tracker-card">

          <div className="tracker-header">

            <div className="tracker-title-col">
              <span className="tracker-eyebrow">
                Order Status
              </span>

              <h3 className="tracker-date">
                {status}
              </h3>
            </div>

            <div className="tracker-shipping-method">
              <Truck size={18} />
              <span>Delivery</span>
            </div>

          </div>

          <div className="tracker-steps-line">

            <div className="tracker-step completed">
              <div className="step-circle">
                <CheckCircle2 size={16} />
              </div>

              <span className="step-label">
                Order Placed
              </span>
            </div>

            <div
              className={`tracker-step ${
                status !== 'Pending' ? 'completed' : ''
              }`}
            >
              <div className="step-circle">
                <Package size={16} />
              </div>

              <span className="step-label">
                Processing
              </span>
            </div>

            <div
              className={`tracker-step ${
                status === 'Shipped' ||
                status === 'Delivered'
                  ? 'completed'
                  : ''
              }`}
            >
              <div className="step-circle">
                <Truck size={16} />
              </div>

              <span className="step-label">
                Shipped
              </span>
            </div>

            <div
              className={`tracker-step ${
                status === 'Delivered'
                  ? 'completed'
                  : ''
              }`}
            >
              <div className="step-circle">
                <CheckCircle2 size={16} />
              </div>

              <span className="step-label">
                Delivered
              </span>
            </div>

          </div>

        </div>

        <div className="order-details-grid">

          <div className="order-items-card">

            <div className="card-header-flex">

              <h2 className="card-heading">
                <Package size={20} />
                <span>
                  Your Order
                </span>
              </h2>

            </div>

            <div className="order-items-flow">

              {order.orderItems?.map((item, index) => {

                const color =
                  item.selectedColor || item.color;

                const storage =
                  item.selectedStorage || item.storage;

                const ram =
                  item.selectedRam || item.ram;

                return (
                  <div
                    key={index}
                    className="ordered-product-row"
                  >

                    <div className="product-thumb-frame">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="product-thumb-img"
                      />

                    </div>

                    <div className="product-meta-col">

                      <h4 className="product-item-title">
                        {item.name}
                      </h4>

                      <div className="product-item-specs">

                        {color && (
                          <span className="spec-tag">
                            {color}
                          </span>
                        )}

                        {storage && (
                          <span className="spec-tag">
                            {storage}
                          </span>
                        )}

                        {ram && (
                          <span className="spec-tag">
                            {ram}
                          </span>
                        )}

                      </div>

                      <span className="product-item-quantity">
                        Quantity: {item.quantity}
                      </span>

                    </div>

                    <div className="product-item-pricing">

                      <span className="product-item-total">
                        {formatINR(
                          item.price * item.quantity
                        )}
                      </span>

                    </div>

                  </div>
                );
              })}

            </div>

            <div className="order-financial-breakdown">

              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>
                  {formatINR(order.itemsPrice || 0)}
                </span>
              </div>

              <div className="breakdown-row">
                <span>Shipping</span>

                <span className="free-tag">
                  {order.shippingPrice === 0
                    ? 'FREE'
                    : formatINR(order.shippingPrice)}
                </span>
              </div>

              <div className="breakdown-row">
                <span>GST / Tax</span>

                <span>
                  {formatINR(order.taxPrice || 0)}
                </span>
              </div>

              <div className="breakdown-divider" />

              <div className="breakdown-row total-highlight">
                <span>Total</span>

                <span className="total-value">
                  {formatINR(order.totalPrice || 0)}
                </span>
              </div>

            </div>

          </div>

          <div className="order-sidebar-col">

            <div className="sidebar-info-card">

              <h3 className="sidebar-card-title">
                <MapPin size={18} />
                <span>Shipping Address</span>
              </h3>

              <div className="address-content">

                <strong className="recipient-name">
                  {order.shippingAddress?.fullName}
                </strong>

                <p className="address-text">
                  {order.shippingAddress?.street}
                  <br />
                  {order.shippingAddress?.city},{' '}
                  {order.shippingAddress?.state}{' '}
                  {order.shippingAddress?.postalCode}
                  <br />
                  {order.shippingAddress?.country || 'India'}
                </p>

                {order.shippingAddress?.phone && (
                  <p className="phone-text">
                    Phone: {order.shippingAddress.phone}
                  </p>
                )}

              </div>

            </div>

            <div className="sidebar-info-card">

              <h3 className="sidebar-card-title">
                <CreditCard size={18} />
                <span>Payment</span>
              </h3>

              <div className="payment-content">

                <div className="payment-method-row">

                  <span className="payment-method-badge">
                    {order.paymentMethod || 'Cash on Delivery'}
                  </span>

                  <span className="payment-status-badge">
                    <CheckCircle2 size={14} />
                    Confirmed
                  </span>

                </div>

              </div>

            </div>

            <div className="order-actions-container">

              <Link
                to="/account"
                className="order-btn-secondary"
              >
                <Package size={16} />
                <span>My Orders</span>
              </Link>

              <Link
                to="/store"
                className="order-btn-primary"
              >
                <span>Continue Shopping</span>
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};