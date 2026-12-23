import React from 'react';
import { Link } from 'react-router-dom';
import { AppleLogo } from './AppleLogo.jsx';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="apple-dark-footer">
      <div className="footer-container">

        <div className="footer-main-grid">

          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-header">
              <AppleLogo size={20} className="footer-apple-icon" />
              <span>AppleVerse</span>
            </Link>

            <p className="footer-tagline">
              Your premier destination for official Apple hardware,
              trade-in, and personalized support in India.
            </p>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Shop</h4>

            <ul>
              <li><Link to="/category/mac">Mac</Link></li>
              <li><Link to="/category/iphone">iPhone</Link></li>
              <li><Link to="/category/ipad">iPad</Link></li>
              <li><Link to="/category/watch">Watch</Link></li>
              <li><Link to="/category/airpods">AirPods</Link></li>
              <li>
                <Link to="/category/accessories">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Support</h4>

            <ul>
              <li>
                <Link to="/account">Track Order</Link>
              </li>
              <li>
                <Link to="/support">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Account</h4>

            <ul>
              <li>
                <Link to="/account">My Account</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout</Link>
              </li>
              <li>
                <Link to="/login">Login / Sign Up</Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copyright-text">
            © {new Date().getFullYear()} AppleVerse. All rights reserved.
          </div>

          <div className="footer-legal-nav">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};