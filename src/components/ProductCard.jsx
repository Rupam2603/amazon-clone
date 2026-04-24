import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { _id, title, price, mrp, discount, images, rating, numReviews, isPrime, brand } = product;
  const discountPct = mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;

  return (
    <Link to={`/product/${_id}`} className="product-card">
      <div className="pc-img-wrap">
        <img src={images?.[0] || 'https://via.placeholder.com/300x300?text=No+Image'} alt={title} className="pc-img" />
        {discountPct > 0 && <span className="pc-badge">-{discountPct}%</span>}
      </div>
      <div className="pc-info">
        <h3 className="pc-title">{title}</h3>
        <p className="pc-brand">{brand}</p>
        <StarRating rating={rating} count={numReviews} size={14} />
        {product.isDealOfDay && <div className="ltd-badge">Limited time deal</div>}
        <div className="pc-pricing">
          <span className="pc-price">
            <span className="price-symbol">₹</span>
            <span className="price-whole">{price?.toLocaleString('en-IN')}</span>
          </span>
          {mrp > price && <span className="mrp">M.R.P: ₹{mrp?.toLocaleString('en-IN')}</span>}
        </div>
        {isPrime && <div className="prime-logo"><span className="prime-check">✓</span>prime</div>}
      </div>
    </Link>
  );
}
