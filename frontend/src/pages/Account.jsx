import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  LogOut,
  Shield,
  CheckCircle2,
  Save,
  AlertCircle
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';
import { orderService } from '../services/orderService.js';
import { Loader } from '../components/Loader.jsx';
import { formatINR } from '../utils/format.js';

import './Account.css';

export const Account = () => {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [state, setState] = useState(user?.address?.state || '');
  const [postalCode, setPostalCode] = useState(
    user?.address?.postalCode || ''
  );
  const [country, setCountry] = useState(
    user?.address?.country || 'United States'
  );

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login', {
        state: {
          from: { pathname: '/account' }
        }
      });
      return;
    }

    const getOrders = async () => {
      try {
        setLoadingOrders(true);
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error loading orders:', error);
      } finally {
        setLoadingOrders(false);
      }
    };

    getOrders();
  }, [user, navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    setSaveSuccess(false);
    setSaveError('');

    try {
      await updateProfile({
        name: name,
        phone: phone,
        address: {
          street: street,
          city: city,
          state: state,
          postalCode: postalCode,
          country: country
        }
      });

      setSaveSuccess(true);

      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    } catch (error) {
      setSaveError(error.message || 'Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getStatusClass = (status) => {
    if (status === 'Delivered') {
      return 'status-delivered';
    }

    if (status === 'Shipped') {
      return 'status-shipped';
    }

    if (status === 'Processing') {
      return 'status-processing';
    }

    if (status === 'Cancelled') {
      return 'status-cancelled';
    }

    return 'status-pending';
  };

  if (!user) {
    return (
      <Loader
        message="Redirecting to login..."
        fullScreen
      />
    );
  }

  return (
    <div className="account-page-wrapper">
      <div className="app-container">

        <div className="account-header-bar">
          <div className="account-avatar-block">

            <div className="account-avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="account-user-name">
                {user.name}
              </h1>

              <p className="account-user-email">
                {user.email}
              </p>

              {user.role === 'admin' && (
                <span className="admin-tag-pill">
                  <Shield size={12} />
                  Administrator
                </span>
              )}
            </div>
          </div>

          <div className="account-top-actions">

            {user.role === 'admin' && (
              <Link to="/admin" className="btn-secondary">
                <Shield size={16} />
                Admin Portal
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="btn-secondary logout-btn"
            >
              <LogOut size={16} />
              Sign Out
            </button>

          </div>
        </div>

        <div className="account-nav-tabs">

          <button
            onClick={() => setActiveTab('orders')}
            className={`account-tab-btn ${
              activeTab === 'orders' ? 'active' : ''
            }`}
          >
            <Package size={18} />
            My Orders ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`account-tab-btn ${
              activeTab === 'profile' ? 'active' : ''
            }`}
          >
            <User size={18} />
            Profile Settings
          </button>

        </div>

        {activeTab === 'orders' && (
          <div className="orders-tab-content">

            {loadingOrders ? (
              <Loader message="Loading your orders..." />
            ) : orders.length > 0 ? (

              <div className="orders-list-wrapper">

                {orders.map((order) => (

                  <div
                    key={order.id}
                    className="account-order-card"
                  >

                    <div className="account-order-top">

                      <div className="order-meta-left">
                        <span className="order-id-label">
                          ORDER #{order.id}
                        </span>

                        <span className="order-date-label">
                          Placed on{' '}
                          {new Date(order.createdAt).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            }
                          )}
                        </span>
                      </div>

                      <div className="order-meta-right">

                        <span
                          className={`status-badge-custom ${getStatusClass(
                            order.orderStatus
                          )}`}
                        >
                          {order.orderStatus}
                        </span>

                        <span className="order-total-sum">
                          {formatINR(order.totalPrice)}
                        </span>

                      </div>

                    </div>

                    <div className="order-progress-tracker">

                      <div
                        className={`step-node ${
                          [
                            'Pending',
                            'Processing',
                            'Shipped',
                            'Delivered'
                          ].includes(order.orderStatus)
                            ? 'done'
                            : ''
                        }`}
                      >
                        <div className="node-dot"></div>
                        <span>Order Placed</span>
                      </div>

                      <div
                        className={`step-bar ${
                          [
                            'Processing',
                            'Shipped',
                            'Delivered'
                          ].includes(order.orderStatus)
                            ? 'done'
                            : ''
                        }`}
                      ></div>

                      <div
                        className={`step-node ${
                          [
                            'Processing',
                            'Shipped',
                            'Delivered'
                          ].includes(order.orderStatus)
                            ? 'done'
                            : ''
                        }`}
                      >
                        <div className="node-dot"></div>
                        <span>Processing</span>
                      </div>

                      <div
                        className={`step-bar ${
                          ['Shipped', 'Delivered'].includes(
                            order.orderStatus
                          )
                            ? 'done'
                            : ''
                        }`}
                      ></div>

                      <div
                        className={`step-node ${
                          ['Shipped', 'Delivered'].includes(
                            order.orderStatus
                          )
                            ? 'done'
                            : ''
                        }`}
                      >
                        <div className="node-dot"></div>
                        <span>Shipped</span>
                      </div>

                      <div
                        className={`step-bar ${
                          order.orderStatus === 'Delivered'
                            ? 'done'
                            : ''
                        }`}
                      ></div>

                      <div
                        className={`step-node ${
                          order.orderStatus === 'Delivered'
                            ? 'done'
                            : ''
                        }`}
                      >
                        <div className="node-dot"></div>
                        <span>Delivered</span>
                      </div>

                    </div>

                    <div className="order-items-subgrid">

                      {order.orderItems.map((item, index) => (

                        <div
                          key={index}
                          className="order-item-inline"
                        >

                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                          />

                          <div className="order-item-inline-info">

                            <Link
                              to={`/product/${item.product}`}
                              className="item-name-link"
                            >
                              {item.name}
                            </Link>

                            <span className="item-specs">
                              Qty: {item.quantity}
                              {item.selectedColor
                                ? ` • ${item.selectedColor}`
                                : ''}
                              {item.selectedStorage
                                ? ` • ${item.selectedStorage}`
                                : ''}
                            </span>

                          </div>

                          <span className="item-price-col">
                            {formatINR(
                              item.price * item.quantity
                            )}
                          </span>

                        </div>

                      ))}

                    </div>

                    <div className="order-shipping-destination">

                      <MapPin
                        size={14}
                        className="pin-icon"
                      />

                      <span>
                        Delivering to{' '}
                        <strong>
                          {order.shippingAddress.fullName}
                        </strong>
                        {' — '}
                        {order.shippingAddress.street},{' '}
                        {order.shippingAddress.city},{' '}
                        {order.shippingAddress.state}{' '}
                        {order.shippingAddress.postalCode}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="orders-empty-box">

                <Package
                  size={48}
                  className="empty-pkg-icon"
                />

                <h3>
                  You haven't placed any orders yet.
                </h3>

                <p>
                  Your orders will appear here after you
                  make a purchase.
                </p>

                <Link
                  to="/store"
                  className="btn-primary"
                  style={{ marginTop: '20px' }}
                >
                  Explore Store
                </Link>

              </div>

            )}

          </div>
        )}

        {activeTab === 'profile' && (

          <div className="profile-tab-content">

            <div className="profile-settings-card">

              <h2 className="settings-section-title">
                Personal Information & Address
              </h2>

              {saveSuccess && (
                <div
                  className="alert-success"
                  style={{ marginBottom: '20px' }}
                >
                  <CheckCircle2 size={16} />
                  Profile updated successfully.
                </div>
              )}

              {saveError && (
                <div
                  className="alert-error"
                  style={{ marginBottom: '20px' }}
                >
                  <AlertCircle size={16} />
                  {saveError}
                </div>
              )}

              <form
                onSubmit={handleUpdateProfile}
                className="profile-edit-form"
              >

                <div className="form-two-col">

                  <div className="form-group">
                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Email
                    </label>

                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="form-input"
                      style={{ opacity: 0.7 }}
                    />
                  </div>

                </div>

                <div className="form-group">

                  <label className="form-label">
                    Contact Phone
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="+1 (555) 000-0000"
                    className="form-input"
                  />

                </div>

                <div className="settings-divider"></div>

                <h3 className="sub-section-title">
                  Shipping Address
                </h3>

                <div className="form-group">

                  <label className="form-label">
                    Street Address
                  </label>

                  <input
                    type="text"
                    value={street}
                    onChange={(e) =>
                      setStreet(e.target.value)
                    }
                    placeholder="Enter your street address"
                    className="form-input"
                  />

                </div>

                <div className="form-three-col">

                  <div className="form-group">
                    <label className="form-label">
                      City
                    </label>

                    <input
                      type="text"
                      value={city}
                      onChange={(e) =>
                        setCity(e.target.value)
                      }
                      placeholder="City"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      State
                    </label>

                    <input
                      type="text"
                      value={state}
                      onChange={(e) =>
                        setState(e.target.value)
                      }
                      placeholder="State"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Postal Code
                    </label>

                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) =>
                        setPostalCode(e.target.value)
                      }
                      placeholder="Postal Code"
                      className="form-input"
                    />
                  </div>

                </div>

                <div className="form-group">

                  <label className="form-label">
                    Country
                  </label>

                  <input
                    type="text"
                    value={country}
                    onChange={(e) =>
                      setCountry(e.target.value)
                    }
                    className="form-input"
                  />

                </div>

                <button
                  type="submit"
                  className="btn-primary profile-save-btn"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </form>

            </div>

          </div>

        )}

      </div>
    </div>
  );
};