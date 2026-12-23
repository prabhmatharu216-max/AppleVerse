import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  Package,
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Search,
  RefreshCw,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';
import { productService } from '../services/productService.js';
import { orderService } from '../services/orderService.js';
import { Loader } from '../components/Loader.jsx';
import { formatINR } from '../utils/format.js';

import './AdminDashboard.css';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [modalForm, setModalForm] = useState({
    name: '',
    tagline: '',
    category: 'iPhone',
    price: 999,
    originalPrice: 1099,
    stock: 25,
    image: '',
    description: '',
    featured: false
  });

  const [modalError, setModalError] = useState('');
  const [submittingProduct, setSubmittingProduct] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [notification, setNotification] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login', {
        state: {
          from: { pathname: '/admin' }
        }
      });
      return;
    }

    if (user.role !== 'admin') {
      navigate('/account');
      return;
    }

    loadAdminData();
  }, [user, navigate]);

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const showNotification = (message, type) => {
    setNotification({
      message,
      type: type || 'success'
    });
  };

  const loadAdminData = async () => {
    try {
      setLoading(true);

      const productsData = await productService.getProducts();
      const ordersData = await orderService.getAllOrders();

      setProducts(productsData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error loading admin data:', error);
      showNotification(
        error.message || 'Failed to load data',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingProduct(null);

    setModalForm({
      name: '',
      tagline: '',
      category: 'iPhone',
      price: 999,
      originalPrice: 1099,
      stock: 25,
      image:
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      description: '',
      featured: false
    });

    setModalError('');
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);

    setModalForm({
      name: product.name,
      tagline: product.tagline,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      stock: product.stock,
      image: product.image,
      description: product.description,
      featured: !!product.featured
    });

    setModalError('');
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    try {
      setSubmittingProduct(true);
      setModalError('');

      if (editingProduct) {
        const updatedProduct = await productService.updateProduct(
          editingProduct.id,
          {
            ...modalForm,
            colors: editingProduct.colors || [
              {
                name: 'Default',
                hex: '#000000'
              }
            ]
          }
        );

        setProducts((oldProducts) =>
          oldProducts.map((product) =>
            product.id === updatedProduct.id
              ? updatedProduct
              : product
          )
        );

        showNotification('Product updated successfully.');
      } else {
        const newProduct = await productService.createProduct({
          ...modalForm,
          colors: [
            {
              name: 'Natural Titanium',
              hex: '#8a857e'
            },
            {
              name: 'Black',
              hex: '#1d1d1f'
            }
          ],
          storageOptions: ['128GB', '256GB', '512GB'],
          rating: 5,
          numReviews: 1,
          specifications: {
            Category: modalForm.category
          }
        });

        setProducts((oldProducts) => [
          newProduct,
          ...oldProducts
        ]);

        showNotification('Product created successfully.');
      }

      setIsProductModalOpen(false);
    } catch (error) {
      setModalError(
        error.message || 'Failed to save product'
      );
    } finally {
      setSubmittingProduct(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete) {
      return;
    }

    try {
      await productService.deleteProduct(productToDelete.id);

      setProducts((oldProducts) =>
        oldProducts.filter(
          (product) => product.id !== productToDelete.id
        )
      );

      setProductToDelete(null);
      showNotification('Product deleted successfully.');
    } catch (error) {
      setProductToDelete(null);

      showNotification(
        error.message || 'Failed to delete product',
        'error'
      );
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const updatedOrder =
        await orderService.updateOrderStatus(
          orderId,
          status
        );

      setOrders((oldOrders) =>
        oldOrders.map((order) =>
          order.id === updatedOrder.id
            ? updatedOrder
            : order
        )
      );

      if (selectedOrder?.id === orderId) {
        setSelectedOrder(updatedOrder);
      }

      showNotification(
        `Order status changed to ${status}.`
      );
    } catch (error) {
      showNotification(
        error.message || 'Failed to update order',
        'error'
      );
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <Loader
        message="Checking admin access..."
        fullScreen
      />
    );
  }

  const filteredProducts = products.filter((product) => {
    const search = searchQuery.toLowerCase();

    return (
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  });

  const filteredOrders = orders.filter((order) => {
    const search = searchQuery.toLowerCase();

    return (
      order.id.toLowerCase().includes(search) ||
      order.shippingAddress.fullName
        .toLowerCase()
        .includes(search)
    );
  });

  return (
    <div className="admin-portal-wrapper">

      {notification && (
        <div
          style={{
            position: 'fixed',
            top: '85px',
            right: '25px',
            zIndex: 10000,
            minWidth: '300px',
            maxWidth: '420px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '15px 16px',
            background: '#ffffff',
            borderRadius: '14px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
            borderLeft:
              notification.type === 'error'
                ? '4px solid #ff3b30'
                : '4px solid #34c759'
          }}
        >
          {notification.type === 'error' ? (
            <AlertCircle
              size={20}
              style={{
                color: '#ff3b30'
              }}
            />
          ) : (
            <CheckCircle
              size={20}
              style={{
                color: '#34c759'
              }}
            />
          )}

          <span
            style={{
              flex: 1,
              fontSize: '14px',
              color: '#1d1d1f'
            }}
          >
            {notification.message}
          </span>

          <button
            onClick={() => setNotification(null)}
            style={{
              border: 'none',
              background: 'transparent',
              cursor: 'pointer'
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {productToDelete && (
        <div
          className="admin-modal-overlay"
          onClick={() => setProductToDelete(null)}
        >
          <div
            className="admin-modal-box"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '450px'
            }}
          >
            <div className="modal-header">
              <h2>Delete Product</h2>

              <button
                onClick={() => setProductToDelete(null)}
                className="close-btn"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '10px 0 20px' }}>
              <p
                style={{
                  fontSize: '16px',
                  margin: 0
                }}
              >
                Are you sure you want to delete{' '}
                <strong>{productToDelete.name}</strong>?
              </p>

              <p
                style={{
                  color: '#6e6e73',
                  fontSize: '14px'
                }}
              >
                This action cannot be undone.
              </p>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="btn-secondary"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteProduct}
                className="btn-primary"
                style={{
                  background: '#ff3b30'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="admin-header-bar">
        <div className="app-container admin-header-inner">

          <div className="admin-title-badge">

            <div>
              <h1 className="admin-title">
                AppleVerse Admin
              </h1>

              <p className="admin-subtitle">
                Manage products and orders.
              </p>
            </div>
          </div>

          <div className="admin-actions-bar">

            {/* <button
              onClick={loadAdminData}
              className="btn-secondary refresh-btn"
            >
            
              Refresh
            </button> */}

            {activeTab === 'products' && (
              <button
                onClick={handleOpenCreateModal}
                className="btn-primary"
              >
                <Plus size={16} />
                Add new Product
              </button>
            )}

          </div>
        </div>
      </div>

      <div className="app-container admin-main-content">

        <div className="admin-navigation-tabs">

          <button
            onClick={() => setActiveTab('products')}
            className={`admin-tab ${
              activeTab === 'products' ? 'active' : ''
            }`}
          >
            {/* <Package size={17} /> */}
            Products ({products.length})
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`admin-tab ${
              activeTab === 'orders' ? 'active' : ''
            }`}
          >
            {/* <ShoppingBag size={17} /> */}
            Orders ({orders.length})
          </button>

        </div>

        <div className="admin-search-strip">

          <Search
            size={16}
            className="search-icon"
          />

          <input
            type="text"
            placeholder={
              activeTab === 'products'
                ? 'Search products...'
                : 'Search orders...'
            }
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            className="admin-search-input"
          />

        </div>

        {activeTab === 'products' && (
          <div className="admin-table-card">

            {loading ? (
              <Loader message="Loading products..." />
            ) : filteredProducts.length > 0 ? (

              <div className="table-responsive">

                <table className="admin-data-table">

                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Rating</th>
                      <th>Featured</th>
                      <th
                        style={{
                          textAlign: 'right'
                        }}
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredProducts.map((product) => (

                      <tr key={product.id}>

                        <td>
                          <div className="table-product-cell">

                            <img
                              src={product.image}
                              alt={product.name}
                              className="table-thumb"
                              referrerPolicy="no-referrer"
                            />

                            <div>
                              <strong>
                                {product.name}
                              </strong>

                              <span className="table-sub">
                                {product.tagline}
                              </span>
                            </div>

                          </div>
                        </td>

                        <td>
                          <span className="category-pill">
                            {product.category}
                          </span>
                        </td>

                        <td>
                          <strong>
                            {formatINR(product.price)}
                          </strong>
                        </td>

                        <td>
                          <span
                            className={`stock-indicator ${
                              product.stock < 5
                                ? 'low'
                                : ''
                            }`}
                          >
                            {product.stock} units
                          </span>
                        </td>

                        <td>
                          ★ {product.rating}
                        </td>

                        <td>
                          {product.featured
                            ? 'Yes'
                            : 'No'}
                        </td>

                        <td
                          style={{
                            textAlign: 'right'
                          }}
                        >
                          <div className="table-action-btns">

                            <button
                              onClick={() =>
                                handleOpenEditModal(
                                  product
                                )
                              }
                              className="action-icon-btn edit"
                              title="Edit product"
                            >
                              <Edit2 size={16} />
                            </button>

                            <button
                              onClick={() =>
                                setProductToDelete(
                                  product
                                )
                              }
                              className="action-icon-btn delete"
                              title="Delete product"
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            ) : (

              <div className="admin-empty-state">
                <p>
                  No products found.
                </p>
              </div>

            )}

          </div>
        )}

        {activeTab === 'orders' && (
          <div className="admin-table-card">

            {loading ? (
              <Loader message="Loading orders..." />
            ) : filteredOrders.length > 0 ? (

              <div className="table-responsive">

                <table className="admin-data-table">

                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th
                        style={{
                          textAlign: 'right'
                        }}
                      >
                        Details
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredOrders.map((order) => (

                      <tr key={order.id}>

                        <td>
                          <strong className="order-id-code">
                            {order.id}
                          </strong>
                        </td>

                        <td>
                          <strong>
                            {order.shippingAddress.fullName}
                          </strong>

                          <div className="table-sub">
                            {order.shippingAddress.city},{' '}
                            {order.shippingAddress.state}
                          </div>
                        </td>

                        <td>
                          {order.orderItems.length}{' '}
                          item
                          {order.orderItems.length !== 1
                            ? 's'
                            : ''}
                        </td>

                        <td>
                          <strong>
                            {formatINR(
                              order.totalPrice
                            )}
                          </strong>
                        </td>

                        <td>
                          <span className="payment-method-tag">
                            {order.paymentMethod}
                          </span>
                        </td>

                        <td>

                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              handleUpdateOrderStatus(
                                order.id,
                                e.target.value
                              )
                            }
                            className={`status-select ${order.orderStatus.toLowerCase()}`}
                          >
                            <option value="Pending">
                              Pending
                            </option>

                            <option value="Processing">
                              Processing
                            </option>

                            <option value="Shipped">
                              Shipped
                            </option>

                            <option value="Delivered">
                              Delivered
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>
                          </select>

                        </td>

                        <td className="table-sub">
                          {new Date(
                            order.createdAt
                          ).toLocaleDateString()}
                        </td>

                        <td
                          style={{
                            textAlign: 'right'
                          }}
                        >
                          <button
                            onClick={() =>
                              setSelectedOrder(order)
                            }
                            className="btn-secondary btn-sm"
                          >
                            <Eye size={14} />
                            View
                          </button>
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            ) : (

              <div className="admin-empty-state">
                <p>
                  No orders found.
                </p>
              </div>

            )}

          </div>
        )}

      </div>

      {isProductModalOpen && (
        <div
          className="admin-modal-overlay"
          onClick={() =>
            setIsProductModalOpen(false)
          }
        >

          <div
            className="admin-modal-box"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <h2>
                {editingProduct
                  ? 'Edit Product'
                  : 'Add Product'}
              </h2>

              <button
                onClick={() =>
                  setIsProductModalOpen(false)
                }
                className="close-btn"
              >
                <X size={20} />
              </button>

            </div>

            {modalError && (
              <div
                className="alert-error"
                style={{
                  marginBottom: '16px'
                }}
              >
                {modalError}
              </div>
            )}

            <form
              onSubmit={handleSaveProduct}
              className="modal-form"
            >

              <div className="form-group">

                <label className="form-label">
                  Product Name *
                </label>

                <input
                  type="text"
                  required
                  value={modalForm.name}
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      name: e.target.value
                    })
                  }
                  placeholder="Product name"
                  className="form-input"
                />

              </div>

              <div className="form-two-col">

                <div className="form-group">

                  <label className="form-label">
                    Category *
                  </label>

                  <select
                    value={modalForm.category}
                    onChange={(e) =>
                      setModalForm({
                        ...modalForm,
                        category: e.target.value
                      })
                    }
                    className="form-select"
                  >
                    <option value="iPhone">
                      iPhone
                    </option>

                    <option value="Mac">
                      Mac
                    </option>

                    <option value="iPad">
                      iPad
                    </option>

                    <option value="Watch">
                      Watch
                    </option>

                    <option value="AirPods">
                      AirPods
                    </option>

                    <option value="Accessories">
                      Accessories
                    </option>
                  </select>

                </div>

                <div className="form-group">

                  <label className="form-label">
                    Stock *
                  </label>

                  <input
                    type="number"
                    min="0"
                    required
                    value={modalForm.stock}
                    onChange={(e) =>
                      setModalForm({
                        ...modalForm,
                        stock: Number(
                          e.target.value
                        )
                      })
                    }
                    className="form-input"
                  />

                </div>

              </div>

              <div className="form-two-col">

                <div className="form-group">

                  <label className="form-label">
                    Price (₹) *
                  </label>

                  <input
                    type="number"
                    required
                    value={modalForm.price}
                    onChange={(e) =>
                      setModalForm({
                        ...modalForm,
                        price: Number(
                          e.target.value
                        )
                      })
                    }
                    className="form-input"
                  />

                </div>

                <div className="form-group">

                  <label className="form-label">
                    Original Price (₹)
                  </label>

                  <input
                    type="number"
                    value={
                      modalForm.originalPrice
                    }
                    onChange={(e) =>
                      setModalForm({
                        ...modalForm,
                        originalPrice: Number(
                          e.target.value
                        )
                      })
                    }
                    className="form-input"
                  />

                </div>

              </div>

              <div className="form-group">

                <label className="form-label">
                  Tagline *
                </label>

                <input
                  type="text"
                  required
                  value={modalForm.tagline}
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      tagline: e.target.value
                    })
                  }
                  placeholder="Product tagline"
                  className="form-input"
                />

              </div>

              <div className="form-group">

                <label className="form-label">
                  Image URL *
                </label>

                <input
                  type="url"
                  required
                  value={modalForm.image}
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      image: e.target.value
                    })
                  }
                  placeholder="https://..."
                  className="form-input"
                />

              </div>

              <div className="form-group">

                <label className="form-label">
                  Description *
                </label>

                <textarea
                  required
                  rows={3}
                  value={modalForm.description}
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      description: e.target.value
                    })
                  }
                  placeholder="Product description"
                  className="form-textarea"
                />

              </div>

              <div className="form-group">

                <label className="checkbox-row">

                  <input
                    type="checkbox"
                    checked={modalForm.featured}
                    onChange={(e) =>
                      setModalForm({
                        ...modalForm,
                        featured: e.target.checked
                      })
                    }
                  />

                  <span>
                    Show as featured product
                  </span>

                </label>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  onClick={() =>
                    setIsProductModalOpen(false)
                  }
                  className="btn-secondary"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submittingProduct}
                  className="btn-primary"
                >
                  {submittingProduct
                    ? 'Saving...'
                    : editingProduct
                    ? 'Update Product'
                    : 'Create Product'}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {selectedOrder && (
        <div
          className="admin-modal-overlay"
          onClick={() =>
            setSelectedOrder(null)
          }
        >

          <div
            className="admin-modal-box"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <h2>
                Order #{selectedOrder.id}
              </h2>

              <button
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="close-btn"
              >
                <X size={20} />
              </button>

            </div>

            <div className="order-detail-modal-body">

              <div className="order-summary-metrics">

                <div>
                  <span className="metric-lbl">
                    Status
                  </span>

                  <strong>
                    {selectedOrder.orderStatus}
                  </strong>
                </div>

                <div>
                  <span className="metric-lbl">
                    Payment
                  </span>

                  <strong>
                    {selectedOrder.paymentMethod}
                  </strong>
                </div>

                <div>
                  <span className="metric-lbl">
                    Total
                  </span>

                  <strong>
                    {formatINR(
                      selectedOrder.totalPrice
                    )}
                  </strong>
                </div>

              </div>

              <div className="order-recipient-box">

                <h4>
                  Customer Information
                </h4>

                <p>
                  <strong>
                    {
                      selectedOrder
                        .shippingAddress.fullName
                    }
                  </strong>
                </p>

                <p>
                  {
                    selectedOrder
                      .shippingAddress.street
                  }
                </p>

                <p>
                  {
                    selectedOrder
                      .shippingAddress.city
                  }
                  ,{' '}
                  {
                    selectedOrder
                      .shippingAddress.state
                  }{' '}
                  {
                    selectedOrder
                      .shippingAddress.postalCode
                  }
                </p>

                <p>
                  {
                    selectedOrder
                      .shippingAddress.country
                  }
                </p>

                <p>
                  Phone:{' '}
                  {
                    selectedOrder
                      .shippingAddress.phone
                  }
                </p>

              </div>

              <div className="order-items-scroll">

                <h4>
                  Ordered Products (
                  {selectedOrder.orderItems.length}
                  )
                </h4>

                {selectedOrder.orderItems.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="admin-order-item-row"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                      />

                      <div className="item-txt">

                        <strong>
                          {item.name}
                        </strong>

                        <span>
                          Qty: {item.quantity}
                          {item.selectedColor
                            ? ` • ${item.selectedColor}`
                            : ''}
                          {item.selectedStorage
                            ? ` • ${item.selectedStorage}`
                            : ''}
                        </span>

                      </div>

                      <span>
                        {formatINR(
                          item.price *
                            item.quantity
                        )}
                      </span>

                    </div>

                  )
                )}

              </div>

              <div
                className="modal-actions"
                style={{
                  marginTop: '20px'
                }}
              >

                <button
                  onClick={() =>
                    setSelectedOrder(null)
                  }
                  className="btn-primary"
                  style={{
                    width: '100%'
                  }}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};