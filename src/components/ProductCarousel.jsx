import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import './ProductCarousel.css';

export default function ProductCarousel({ title, products }) {
  const ref = useRef();
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  if (!products?.length) return null;

  return (
    <div className="prod-carousel container">
      <div className="pc-header">
        <h2 className="section-title">{title}</h2>
        <div className="pc-arrows">
          <button onClick={() => scroll(-1)}><FiChevronLeft size={22} /></button>
          <button onClick={() => scroll(1)}><FiChevronRight size={22} /></button>
        </div>
      </div>
      <div className="pc-track" ref={ref}>
        {products.map(p => <div key={p._id} className="pc-slide"><ProductCard product={p} /></div>)}
      </div>
    </div>
  );
}
