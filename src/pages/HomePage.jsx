import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';
import CategoryCards from '../components/CategoryCards';
import ProductCarousel from '../components/ProductCarousel';
import DealCard from '../components/DealCard';
import Loader from '../components/Loader';
import { getProducts } from '../api/products';
import './HomePage.css';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [electronics, setElectronics] = useState([]);
  const [fashion, setFashion] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [featRes, dealRes, elecRes, fashRes, bookRes] = await Promise.all([
          getProducts({ featured: true, limit: 12 }),
          getProducts({ deals: true, limit: 8 }),
          getProducts({ category: 'Electronics', limit: 10 }),
          getProducts({ category: 'Fashion', limit: 10 }),
          getProducts({ category: 'Books', limit: 10 }),
        ]);
        setFeatured(featRes.data.products);
        setDeals(dealRes.data.products);
        setElectronics(elecRes.data.products);
        setFashion(fashRes.data.products);
        setBooks(bookRes.data.products);
      } catch { /* API may not be running */ }
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      <HeroCarousel />
      <CategoryCards />

      {/* Deals of the Day */}
      {deals.length > 0 && (
        <div className="deals-section container">
          <div className="section-header">
            <h2 className="section-title">⚡ Today's Deals</h2>
            <Link to="/search?deals=true" className="section-link">See all deals →</Link>
          </div>
          <div className="deals-grid">{deals.map(p => <DealCard key={p._id} product={p} />)}</div>
        </div>
      )}

      {/* Featured Products */}
      {featured.length > 0 && <ProductCarousel title="Featured Products" products={featured} />}

      {/* Amazon Services Banner */}
      <div className="services-strip container">
        <div className="service-item">
          <div className="service-icon">🚚</div>
          <div><strong>FREE Delivery</strong><span>On orders over ₹499</span></div>
        </div>
        <div className="service-item">
          <div className="service-icon">🔄</div>
          <div><strong>Easy Returns</strong><span>10-day return policy</span></div>
        </div>
        <div className="service-item">
          <div className="service-icon">🔒</div>
          <div><strong>Secure Payment</strong><span>100% protected</span></div>
        </div>
        <div className="service-item">
          <div className="service-icon">💬</div>
          <div><strong>24/7 Support</strong><span>Dedicated help center</span></div>
        </div>
      </div>

      {/* Category Carousels */}
      {electronics.length > 0 && <ProductCarousel title="Top in Electronics" products={electronics} />}
      {fashion.length > 0 && <ProductCarousel title="Fashion Picks for You" products={fashion} />}

      {/* Promotional Banners */}
      <div className="promo-banners container">
        <div className="promo-card promo-prime">
          <div className="promo-content">
            <span className="promo-badge">prime</span>
            <h3>Join Prime Today</h3>
            <p>Free fast delivery, video streaming, ad-free music & exclusive deals</p>
            <button className="btn-amazon">Try Prime FREE for 30 days</button>
          </div>
          <div className="promo-visual">✦</div>
        </div>
        <div className="promo-card promo-seller">
          <div className="promo-content">
            <h3>Sell on Amazon</h3>
            <p>Reach crores of customers. Register now & grow your business.</p>
            <button className="btn-amazon-orange">Start Selling</button>
          </div>
          <div className="promo-visual">🏪</div>
        </div>
      </div>

      {books.length > 0 && <ProductCarousel title="Bestselling Books" products={books} />}

      {/* Trust Banner */}
      <div className="trust-banner">
        <div className="container trust-inner">
          <h2>Why shop on Amazon.in?</h2>
          <div className="trust-cards">
            <div className="trust-card">
              <span className="trust-num">10Cr+</span>
              <span>Products Available</span>
            </div>
            <div className="trust-card">
              <span className="trust-num">19,000+</span>
              <span>PIN codes served</span>
            </div>
            <div className="trust-card">
              <span className="trust-num">100%</span>
              <span>Purchase Protection</span>
            </div>
            <div className="trust-card">
              <span className="trust-num">₹0</span>
              <span>Delivery on Prime</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
