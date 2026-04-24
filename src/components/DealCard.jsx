import { Link } from 'react-router-dom';
import './DealCard.css';

export default function DealCard({ product }) {
  const discountPct = product.mrp > 0 ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;
  return (
    <Link to={`/product/${product._id}`} className="deal-card">
      <div className="deal-img-wrap">
        <img src={product.images?.[0] || ''} alt={product.title} />
        <span className="deal-timer">⚡ Limited time deal</span>
      </div>
      <div className="deal-info">
        <span className="deal-discount">{discountPct}% off</span>
        <span className="deal-tag">Deal of the Day</span>
      </div>
      <p className="deal-title">{product.title}</p>
      <div className="deal-pricing">
        <span className="deal-price">
          <span className="price-symbol">₹</span>
          <span className="price-whole">{product.price?.toLocaleString('en-IN')}</span>
        </span>
        <span className="mrp">M.R.P: ₹{product.mrp?.toLocaleString('en-IN')}</span>
      </div>
    </Link>
  );
}
