import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';

import { productService } from '../services/productService.js';
import { formatINR } from '../utils/format.js';

import './SearchBar.css';

const popularSearches = [
  'iPhone 17 Pro',
  'MacBook Air M3',
  'AirPods Pro 2',
  'Apple Watch Ultra 2',
  'iPad Pro',
  'MagSafe Charger'
];

export const SearchBar = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const data = await productService.getProducts({
          search: query.trim()
        });

        setResults(data.slice(0, 5));
      } catch (error) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const selectProduct = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const searchProducts = (e) => {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    onClose();
    navigate(
      `/store?search=${encodeURIComponent(query.trim())}`
    );
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="apple-search-overlay"
      onClick={onClose}
    >
      <div
        className="apple-search-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <form
          onSubmit={searchProducts}
          className="search-input-form"
        >
          <Search
            size={20}
            className="search-input-icon"
          />

          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search products..."
            onChange={(e) => setQuery(e.target.value)}
            className="search-input-field"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="search-clear-btn"
            >
              <X size={16} />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="search-close-btn"
          >
            Cancel
          </button>
        </form>

        <div className="search-results-wrapper">

          {loading ? (
            <div className="search-loading-state">
              Searching...
            </div>
          ) : query.trim() ? (

            results.length > 0 ? (
              <div className="search-suggestions-list">

                <p className="search-section-label">
                  Products
                </p>

                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() =>
                      selectProduct(product.id)
                    }
                    className="search-result-item"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="search-result-thumb"
                    />

                    <div className="search-result-info">
                      <h4 className="search-result-name">
                        {product.name}
                      </h4>

                      <p className="search-result-sub">
                        {product.category} • From{' '}
                        {formatINR(product.price)}
                      </p>
                    </div>

                    <ArrowRight
                      size={16}
                      className="search-arrow-icon"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={searchProducts}
                  className="search-view-all-btn"
                >
                  See all results
                </button>

              </div>
            ) : (
              <div className="search-no-results">
                <p>
                  No products found for "{query}"
                </p>

                <p className="subtext">
                  Try searching for iPhone, iPad or Watch.
                </p>
              </div>
            )

          ) : (

            <div className="search-quick-links">

              <p className="search-section-label">
                Popular Searches
              </p>

              <div className="quick-tags-grid">
                {popularSearches.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className="quick-search-pill"
                  >
                    {item}
                  </button>
                ))}
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};