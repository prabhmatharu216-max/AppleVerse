import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Cpu, Camera } from 'lucide-react';

import iphone17Pro from '../assets/images/dashboard/iphoneseries/iphone-17-Pro.png';
import appleLogo from '../assets/images/dashboard/apple-logo.png';

import './Hero.css';

export const Hero = () => {
  return (
    <section className="apple-hero-section">
      <div className="hero-inner-container">

        <div className="hero-single-grid">

          <div className="hero-content">

            <div className="hero-eyebrow-badge">
              <span>Built for Apple Intelligence</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-apple-badge">
                <img
                  src={appleLogo}
                  alt="Apple"
                  className="hero-apple-logo"
                />
              </span>

              <span>iPhone 17 Pro</span>
            </h1>

            <h2 className="hero-tagline">
              Titanium. Supercharged by A19 Pro.
            </h2>

            <p className="hero-description">
              Forged in grade 5 titanium with an all-new
              Ceramic Shield 2 and the A19 Pro chip with
              hardware-accelerated ray tracing and 48MP Pro
              camera system.
            </p>

            <div className="hero-quick-specs">

              <div className="hero-spec-pill">
                <span>A19 Pro Chip</span>
              </div>

              <div className="hero-spec-pill">
                <span>48MP Fusion 5x Zoom</span>
              </div>

              <div className="hero-spec-pill">
                <span>Grade 5 Titanium</span>
              </div>

            </div>

            <p className="hero-pricing">
              From ₹1,19,900 
            </p>

            <div className="hero-cta-group">

              <Link
                to="/product/iphone-17-pro"
                className="hero-btn-primary"
              >
                Buy Now
              </Link>

              <Link
                to="/category/iphone"
                className="hero-btn-secondary"
              >
                Learn more
                {/* <ChevronRight size={16} /> */}
              </Link>

            </div>

          </div>

          <div className="hero-image-wrapper">

            <div className="hero-ambient-glow"></div>
            <div className="hero-specular-ring"></div>

            <img
              src={iphone17Pro}
              alt="iPhone 17 Pro"
              className="hero-product-image"
            />

          </div>

        </div>

      </div>
    </section>
  );
};