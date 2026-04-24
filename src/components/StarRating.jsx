import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './StarRating.css';

export default function StarRating({ rating = 0, count, size = 16 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} size={size} />);
    else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} size={size} />);
    else stars.push(<FaRegStar key={i} size={size} />);
  }
  return (
    <div className="star-rating">
      <div className="stars">{stars}</div>
      {count !== undefined && <span className="rating-count">({count.toLocaleString('en-IN')})</span>}
    </div>
  );
}
