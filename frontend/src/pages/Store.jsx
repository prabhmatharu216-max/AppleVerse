import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  ArrowUpDown,
  SlidersHorizontal
} from 'lucide-react';

import { productService } from '../services/productService.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { Loader } from '../components/Loader.jsx';

import './Store.css';

const categories = [
  'All',
  'iPhone',
  'Mac',
  'iPad',
  'Watch',
  'AirPods',
  'Accessories'
];

export const Store = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get('search') || ''
  );

  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const data = await productService.getProducts({
          category:
            selectedCategory !== 'All'
              ? selectedCategory
              : undefined,
          search: searchTerm.trim() || undefined
        });

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const params = new URLSearchParams(searchParams);

    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }

    setSearchParams(params);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSortBy('featured');
    setSearchParams({});
  };

  let displayedProducts = [...products];

  if (sortBy === 'price-low') {
    displayedProducts.sort(
      (a, b) => Number(a.price || 0) - Number(b.price || 0)
    );
  }

  if (sortBy === 'price-high') {
    displayedProducts.sort(
      (a, b) => Number(b.price || 0) - Number(a.price || 0)
    );
  }

  if (sortBy === 'rating') {
    displayedProducts.sort(
      (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
    );
  }

  if (sortBy === 'newest') {
    displayedProducts.sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    );
  }

  return (
    <div className="store-page-wrapper">

      <section className="store-hero">
        <div className="app-container">

          <div className="store-hero-header">
            <span className="section-eyebrow">
              AppleVerse Store
            </span>

            <h1 className="store-main-title">
              The best way to buy
              <br />
              the products you love.
            </h1>

            <p className="store-main-subtitle">
              Discover Apple products and accessories in one place.
            </p>
          </div>

          <div className="store-category-tabs">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`store-tab-btn ${
                  selectedCategory === category
                    ? 'active'
                    : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>
      </section>

      <section className="store-toolbar-section">
        <div className="app-container store-toolbar-inner">

          <div className="store-search-field">
            <Search
              size={17}
              className="search-field-icon"
            />

            <input
              type="search"
              value={searchTerm}
              placeholder="Search products..."
              className="store-search-input"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="store-controls-group">

            <div className="store-sort-box">
              <ArrowUpDown size={15} />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="store-sort-select"
              >
                <option value="featured">
                  Featured First
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>

                <option value="newest">
                  Newest Releases
                </option>
              </select>
            </div>

          </div>

        </div>
      </section>

      <main className="store-main-content app-container-wide">

        <div className="store-results-header">

          <p className="results-count">
            Showing{' '}
            <strong>{displayedProducts.length}</strong>{' '}
            {displayedProducts.length === 1
              ? 'product'
              : 'products'}

            {selectedCategory !== 'All' && (
              <>
                {' '}in <strong>{selectedCategory}</strong>
              </>
            )}

            {searchTerm && (
              <>
                {' '}matching "<strong>{searchTerm}</strong>"
              </>
            )}
          </p>

        </div>

        {loading ? (
          <div className="store-loading">
            <Loader message="Loading products..." />
          </div>
        ) : displayedProducts.length > 0 ? (
          <div className="grid-responsive">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="store-empty-results">

            <div className="store-empty-icon">
              <Search size={28} />
            </div>

            <h3>No products found</h3>

            <p>
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary"
            >
              Reset Filters
            </button>

          </div>
        )}

      </main>

    </div>
  );
};