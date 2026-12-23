
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User as UserIcon,
  ShieldAlert,
  Menu,
  X,
  LogOut,
  GitCompareArrows
} from 'lucide-react';

import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { SearchBar } from './SearchBar.jsx';
import appleLogo from '../assets/images/dashboard/apple-logo.png';

import './Navbar.css';

export const Navbar = () => {
  const { itemsCount } = useCart();
  const { user, isAdmin, logout } = useAuth();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [compareCount, setCompareCount] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const updateCompareCount = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('appleverse_compare') || '[]'
      );

      setCompareCount(Array.isArray(saved) ? saved.length : 0);
    } catch {
      setCompareCount(0);
    }
  };

  useEffect(() => {
    updateCompareCount();

    window.addEventListener('storage', updateCompareCount);

    return () => {
      window.removeEventListener('storage', updateCompareCount);
    };
  }, []);

  useEffect(() => {
    updateCompareCount();
  }, [location.pathname]);

  const navLinks = [
    { name: 'Store', path: '/store' },
    { name: 'Mac', path: '/category/mac' },
    { name: 'iPad', path: '/category/ipad' },
    { name: 'iPhone', path: '/category/iphone' },
    { name: 'Watch', path: '/category/watch' },
    { name: 'AirPods', path: '/category/airpods' },
    { name: 'Accessories', path: '/category/accessories' },
    { name: 'Support', path: '/support' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <header className={`apple-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">

          <Link to="/" className="navbar-logo">
            <img
              src={appleLogo}
              alt="Apple"
              className="apple-logo-icon"
            />

            <span className="navbar-brand-name">
              AppleVerse
            </span>
          </Link>

          <nav className="navbar-desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `navbar-nav-item ${isActive ? 'active' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">

            <NavLink
              to="/compare"
              className={({ isActive }) =>
                `navbar-action-btn compare-nav-btn ${
                  isActive ? 'active' : ''
                }`
              }
              aria-label="Compare Products"
              title="Compare Products"
            >
              <GitCompareArrows size={17} />

              {compareCount > 0 && (
                <span className="compare-nav-badge">
                  {compareCount}
                </span>
              )}
            </NavLink>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="navbar-action-btn"
              aria-label="Search"
            >
              <Search size={17} />
            </button>

            <Link
              to="/cart"
              className="navbar-action-btn cart-btn"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={17} />

              {itemsCount > 0 && (
                <span className="cart-badge">
                  {itemsCount}
                </span>
              )}
            </Link>

            <div className="navbar-user-wrapper">

              {user ? (
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`navbar-action-btn user-btn ${
                    isUserMenuOpen ? 'active' : ''
                  }`}
                >
                  <UserIcon size={17} />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="navbar-login-link"
                >
                  Sign In
                </Link>
              )}

              {isUserMenuOpen && user && (
                <div className="user-dropdown-menu">

                  <div className="user-dropdown-header">
                    <p className="user-name">{user.name}</p>
                    <p className="user-email">{user.email}</p>

                    {isAdmin && (
                      <span className="admin-chip">
                        Administrator
                      </span>
                    )}
                  </div>

                  <div className="user-dropdown-divider" />

                  <Link
                    to="/account"
                    className="user-dropdown-item"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <UserIcon size={15} />
                    My Apple ID & Orders
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="user-dropdown-item admin-item"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <ShieldAlert size={15} />
                      Admin Dashboard
                    </Link>
                  )}

                  <div className="user-dropdown-divider" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="user-dropdown-item logout-item"
                  >
                    <LogOut size={15} />
                    Sign Out
                  </button>

                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }
              className="navbar-action-btn mobile-menu-toggle"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="navbar-mobile-drawer">
            <div className="mobile-drawer-content">

              <NavLink
                to="/"
                className="mobile-nav-item"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </NavLink>

              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `mobile-nav-item ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}

              <NavLink
                to="/compare"
                className={({ isActive }) =>
                  `mobile-nav-item ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <GitCompareArrows
                  size={17}
                  style={{ marginRight: 8, verticalAlign: 'middle' }}
                />
                Compare Products {compareCount > 0 ? `(${compareCount})` : ''}
              </NavLink>

              <div className="mobile-drawer-divider" />

              {user ? (
                <>
                  <NavLink
                    to="/account"
                    className="mobile-nav-item"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    My Apple ID ({user.name})
                  </NavLink>

                  {isAdmin && (
                    <NavLink
                      to="/admin"
                      className="mobile-nav-item"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Admin Portal
                    </NavLink>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mobile-nav-logout-btn"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <NavLink
                  to="/login"
                  className="mobile-nav-item"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In to Apple ID
                </NavLink>
              )}

            </div>
          </div>
        )}
      </header>

      <SearchBar
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};
