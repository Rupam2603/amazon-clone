import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './HeroCarousel.css';

const slides = [
  { img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', title: 'Great Indian Festival', subtitle: 'Up to 80% off on Electronics, Fashion & more', cta: 'Shop Now', link: '/search?deals=true', overlay: 'rgba(0,0,0,0.5)' },
  { img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', title: 'New Arrivals in Fashion', subtitle: 'Trending styles from top brands starting ₹299', cta: 'Explore Fashion', link: '/search?category=Fashion', overlay: 'rgba(0,0,0,0.4)' },
  { img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', title: 'Electronics Store', subtitle: 'Latest gadgets at best prices – Laptops, Phones & more', cta: 'Shop Electronics', link: '/search?category=Electronics', overlay: 'rgba(0,0,0,0.6)' },
  { img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', title: 'Home & Kitchen Essentials', subtitle: 'Appliances & cookware starting ₹499', cta: 'Shop Now', link: '/search?category=Home %26 Kitchen', overlay: 'rgba(0,0,0,0.4)' },
  { img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', title: 'Bestselling Books', subtitle: 'Fiction, Non-fiction & Self-help starting ₹99', cta: 'Browse Books', link: '/search?category=Books', overlay: 'rgba(0,0,0,0.5)' },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = () => setCurrent(c => (c - 1 + slides.length) % slides.length);

  useEffect(() => { const t = setInterval(next, 5000); return () => clearInterval(t); }, [next]);

  return (
    <div className="hero-carousel">
      {slides.map((s, i) => (
        <div key={i} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img src={s.img} alt={s.title} className="hero-bg-img" />
          <div className="hero-overlay" style={{ background: s.overlay }} />
          <div className="hero-content">
            <span className="hero-tag">Limited Time Offer</span>
            <h1>{s.title}</h1>
            <p>{s.subtitle}</p>
            <button className="btn-amazon-orange hero-cta" onClick={() => navigate(s.link)}>{s.cta}</button>
          </div>
        </div>
      ))}
      <button className="hero-arrow hero-prev" onClick={prev}><FiChevronLeft size={50} strokeWidth={1} /></button>
      <button className="hero-arrow hero-next" onClick={next}><FiChevronRight size={50} strokeWidth={1} /></button>
      <div className="hero-dots">{slides.map((_, i) => <span key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />)}</div>
      <div className="hero-fade" />
    </div>
  );
}
