import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';

import { productService } from '../services/productService.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { Loader } from '../components/Loader.jsx';

import './Store.css';

const CATEGORY_BANNERS = {
  iphone: {
    title: 'iPhone',
    headline: 'Designed to be loved.',
    desc: 'Explore the latest iPhone models with powerful performance and great cameras.'
  },

  mac: {
    title: 'Mac',
    headline: 'Powerful. Simple. Beautiful.',
    desc: 'Explore Mac computers with powerful Apple Silicon performance.'
  },

  ipad: {
    title: 'iPad',
    headline: 'Powerful and versatile.',
    desc: 'Explore iPad models for work, study, creativity and entertainment.'
  },

  watch: {
    title: 'Apple Watch',
    headline: 'A smarter way to stay connected.',
    desc: 'Explore Apple Watch models with useful health and fitness features.'
  },

  airpods: {
    title: 'AirPods',
    headline: 'Sound that moves with you.',
    desc: 'Explore AirPods with great sound and wireless convenience.'
  },

  accessories: {
    title: 'Accessories',
    headline: 'Made to work together.',
    desc: 'Explore useful accessories for your Apple devices.'
  }
};

export const CategoryPage = () => {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryName = (category || '').toLowerCase();

  const banner = CATEGORY_BANNERS[categoryName] || {
    title: category || 'Category',
    headline: 'Explore our products.',
    desc: 'Browse our latest products and accessories.'
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const data = await productService.getProducts({
          category
        });

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [category]);

  return (
    <div className="store-page-wrapper">

      <section className="store-header-banner">
        <div className="app-container">

          <div className="category-breadcrumb">
            <Link to="/store">
              Store
            </Link>

            <ChevronRight size={14} />

            <span>
              {banner.title}
            </span>
          </div>

          <h1 className="category-hero-title">
            {banner.title}
          </h1>

          <h2 className="category-hero-headline">
            {banner.headline}
          </h2>

          <p className="category-hero-desc">
            {banner.desc}
          </p>

        </div>
      </section>

      <main className="app-container store-main-content">

        {loading ? (

          <Loader
            message={`Loading ${banner.title} products...`}
          />

        ) : products.length > 0 ? (

          <div className="store-products-grid">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="store-no-products">

            <h3>
              No products found in this category
            </h3>

            <p>
              Check back soon for new products or explore
              our other categories.
            </p>

            <Link
              to="/store"
              className="apple-btn-secondary"
            >
              <ArrowLeft size={16} />
              Return to Store
            </Link>

          </div>

        )}

      </main>

    </div>
  );
};