import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Sliders,
  Volume2,
  BatteryCharging,
  Star,
  Quote,
  Mail
} from 'lucide-react';

import { productService } from '../services/productService.js';
import { Hero } from '../components/Hero.jsx';
import { Loader } from '../components/Loader.jsx';
import { AppleLogo } from '../components/AppleLogo.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatINR } from '../utils/format.js';
import { productImages } from '../utils/productImages.js';

import './Home.css';

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const heroProduct =
    products.find((product) => product.id === 'iphone-17-pro') ||
    products[0];

  const exploreProducts = [
    {
      id: 'iphone-17-pro',
      name: 'iPhone 17 Pro',
      price: 119900,
      image: productImages['iphone-17-pro'],
      link: '/product/iphone-17-pro'
    },
    {
      id: 'macbook-air-m3',
      name: 'MacBook Air M3',
      price: 114900,
      image: productImages['macbook-air-m3'],
      link: '/product/macbook-air-m3'
    },
    {
      id: 'ipad-pro-m4',
      name: 'iPad Pro',
      price: 99900,
      image: productImages['ipad-pro-m4'],
      link: '/product/ipad-pro-m4'
    },
    {
      id: 'apple-watch-series-10',
      name: 'Apple Watch Series 10',
      price: 46900,
      image: productImages['apple-watch-series-10'],
      link: '/product/apple-watch-series-10'
    },
    {
      id: 'airpods-pro-2',
      name: 'AirPods 4',
      price: 24900,
      image: productImages['airpods-pro-2'],
      link: '/product/airpods-pro-2'
    },
    {
      id: 'airpods-max',
      name: 'AirPods Max',
      price: 59900,
      image: productImages['airpods-max'],
      link: '/product/airpods-max'
    }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail('');

      setTimeout(() => {
        setSubscribed(false);
      }, 3000);
    }
  };

  const handleBuyNow = () => {
    const airpods = products.find(
      (product) => product.id === 'airpods-max'
    );

    if (airpods) {
      addToCart(airpods, 1);
      navigate('/cart');
    } else {
      navigate('/store');
    }
  };

  if (loading) {
    return (
      <Loader
        message="Loading products..."
        fullScreen
      />
    );
  }

  return (
    <div className="home-page-container">

      <Hero product={heroProduct} />

      <section className="explore-section">
        <div className="explore-container">

          <div className="explore-header">
            <h2 className="explore-title">
              Explore Our Products
            </h2>

            <Link
              to="/store"
              className="explore-view-all"
            >
              View All
              <ChevronRight size={15} />
            </Link>
          </div>

          <div className="explore-grid">
            {exploreProducts.map((item) => (
              <Link
                to={item.link}
                key={item.id}
                className="explore-card"
              >
                <div className="explore-card-img-wrap">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="explore-card-img"
                  />
                </div>

                <h3 className="explore-card-name">
                  {item.name}
                </h3>

                <p className="explore-card-price">
                  From {formatINR(item.price)}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      <section className="airpods-banner-section">
        <div className="airpods-banner-container">

          <div className="airpods-content">

            <span className="airpods-new-badge">
              New
            </span>

            <h2 className="airpods-title">
              AirPods Max
            </h2>

            <p className="airpods-subtitle">
              Sound That Surrounds You.
            </p>

            <ul className="airpods-features-list">

              <li>
                <Sliders
                  size={18}
                  className="airpods-feat-icon"
                />
                <span>Personalized Spatial Audio</span>
              </li>

              <li>
                <Volume2
                  size={18}
                  className="airpods-feat-icon"
                />
                <span>Active Noise Cancellation</span>
              </li>

              <li>
                <BatteryCharging
                  size={18}
                  className="airpods-feat-icon"
                />
                <span>Up to 20 Hours Battery Life</span>
              </li>

            </ul>

            <div className="airpods-cta-group">

              <Link
                to="/product/airpods-max"
                className="airpods-btn-blue"
              >
                Learn More
              </Link>

              <button
                onClick={handleBuyNow}
                className="airpods-btn-outline"
              >
                Buy Now
              </button>

            </div>

          </div>

          <div className="airpods-visual">
            <div className="airpods-neon-glow" />

            <img
              src={productImages['airpods-max']}
              alt="AirPods Max"
              className="airpods-image"
            />
          </div>

        </div>
      </section>

      <section className="featured-collection-section">
        <div className="collection-container">

          <h2 className="collection-section-title">
            Featured Collection
          </h2>

          <div className="collection-grid">

            <div
              className="bento-card bento-card-dark"
              onClick={() => navigate('/category/mac')}
            >
              <div className="bento-card-header">

                <div className="bento-brand-tag">
                  <AppleLogo
                    size={16}
                    className="bento-apple-icon"
                  />

                  <span>MacBook Pro</span>
                </div>

                <h3 className="bento-title">
                  Powerful and fast.
                </h3>

              </div>

              <div className="bento-image-wrap">
                <img
                  src={productImages['macbook-air-m3']}
                  alt="MacBook Pro"
                  className="bento-img"
                />
              </div>

              <div className="bento-footer">
                <Link
                  to="/category/mac"
                  className="bento-link"
                >
                  Explore More
                </Link>
              </div>
            </div>

            <div
              className="bento-card bento-card-light"
              onClick={() => navigate('/category/ipad')}
            >
              <div className="bento-card-header">

                <div className="bento-brand-tag">
                  <AppleLogo
                    size={16}
                    className="bento-apple-icon"
                  />

                  <span>iPad Pro</span>
                </div>

                <h3 className="bento-title">
                  Thin and powerful.
                </h3>

              </div>

              <div className="bento-image-wrap">
                <img
                  src={productImages['ipad-pro-m4']}
                  alt="iPad Pro"
                  className="bento-img"
                />
              </div>

              <div className="bento-footer">
                <Link
                  to="/category/ipad"
                  className="bento-link"
                >
                 Explore More
                </Link>
              </div>
            </div>

            <div
              className="bento-card bento-card-dark"
              onClick={() => navigate('/category/watch')}
            >
              <div className="bento-card-header">

                <div className="bento-brand-tag">
                  <AppleLogo
                    size={16}
                    className="bento-apple-icon"
                  />

                  <span>Apple Watch</span>
                </div>

                <h3 className="bento-title">
                  Smart and useful.
                </h3>

              </div>

              <div className="bento-image-wrap">
                <img
                  src={productImages['apple-watch-series-10']}
                  alt="Apple Watch"
                  className="bento-img"
                />
              </div>

              <div className="bento-footer">
                <Link
                  to="/category/watch"
                  className="bento-link"
                >
                  Explore More
                </Link>
              </div>
            </div>

            <div
              className="bento-card bento-card-light"
              onClick={() =>
                navigate('/product/apple-vision-pro')
              }
            >
              <div className="bento-card-header">

                <div className="bento-brand-tag">
                  <AppleLogo
                    size={16}
                    className="bento-apple-icon"
                  />

                  <span>Vision Pro</span>
                </div>

                <h3 className="bento-title">
                  Explore spatial computing.
                </h3>

              </div>

              <div className="bento-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=700&q=80"
                  alt="Apple Vision Pro"
                  className="bento-img"
                />
              </div>

              <div className="bento-footer">
                <Link
                  to="/product/apple-vision-pro"
                  className="bento-link"
                >
                  Explore More
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="value-props-strip-section">
        <div className="value-props-card">

          <div className="value-prop-cell">

            <div className="value-text">
              <h4>Free Delivery</h4>
              <p>Across India on eligible products</p>
            </div>
          </div>

          <div className="value-prop-cell">

            <div className="value-text">
              <h4>Warranty</h4>
              <p>Warranty on selected products</p>
            </div>
          </div>

          <div className="value-prop-cell">

            <div className="value-text">
              <h4>Easy Returns</h4>
              <p>Simple return process</p>
            </div>
          </div>

          <div className="value-prop-cell">

            <div className="value-text">
              <h4>Support</h4>
              <p>We are here to help</p>
            </div>
          </div>

        </div>
      </section>

      <section className="testimonials-section">
        <div className="testimonials-card">

          <h2 className="testimonials-title">
            What Our Customers Say
          </h2>

          <div className="testimonials-grid">

            <div className="review-box">
              <div className="review-box-header">

                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
                  alt="Aman Sharma"
                  className="reviewer-avatar"
                />

                <div className="reviewer-info">
                  <h4 className="reviewer-name">
                    Aman Sharma
                  </h4>

                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        fill="#f5a623"
                        color="#f5a623"
                      />
                    ))}
                  </div>
                </div>

              </div>

              <p className="review-text">
                "Great products and quick delivery. I really liked
                the shopping experience."
              </p>
            </div>

            <div className="review-box">
              <div className="review-box-header">

                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                  alt="Priya Patel"
                  className="reviewer-avatar"
                />

                <div className="reviewer-info">
                  <h4 className="reviewer-name">
                    Priya Patel
                  </h4>

                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        fill="#f5a623"
                        color="#f5a623"
                      />
                    ))}
                  </div>
                </div>

                {/* <Quote
                  size={20}
                  className="review-quote-icon"
                /> */}
              </div>

              <p className="review-text">
                "The website is simple to use and the products
                were easy to find."
              </p>
            </div>

            <div className="review-box">
              <div className="review-box-header">

                <img
                  src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80"
                  alt="Rahul Verma"
                  className="reviewer-avatar"
                />

                <div className="reviewer-info">
                  <h4 className="reviewer-name">
                    Rahul Verma
                  </h4>

                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        fill="#f5a623"
                        color="#f5a623"
                      />
                    ))}
                  </div>
                </div>

                
              </div>

              <p className="review-text">
                "Good shopping experience and a clean website."
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="stay-updated-section">
        <div className="stay-updated-card">

          <div className="stay-updated-left">


            <div>
              <h3 className="stay-updated-title">
                Stay Updated
              </h3>

              <p className="stay-updated-desc">
                Subscribe to get updates about new products
                and offers.
              </p>
            </div>

          </div>

          <form
            onSubmit={handleSubscribe}
            className="stay-updated-form"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="stay-updated-input"
              required
            />

            <button
              type="submit"
              className="stay-updated-btn"
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
            </button>
          </form>

        </div>
      </section>

    </div>
  );
};