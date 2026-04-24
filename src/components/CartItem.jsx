import './CartItem.css';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  return (
    <div className="cart-item">
      <img src={item.images?.[0] || ''} alt={item.title} className="ci-img" />
      <div className="ci-details">
        <h3 className="ci-title">{item.title}</h3>
        <p className="ci-brand">{item.brand}</p>
        {item.isPrime && <span className="prime-badge">✓ Prime</span>}
        <p className="ci-stock" style={{ color: item.stock > 0 ? 'var(--amazon-green)' : 'var(--amazon-red)' }}>
          {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </p>
        <div className="ci-actions">
          <select className="ci-qty" value={item.quantity} onChange={e => updateQuantity(item._id, +e.target.value)}>
            {[...Array(10)].map((_, i) => <option key={i+1} value={i+1}>Qty: {i+1}</option>)}
          </select>
          <button className="ci-delete" onClick={() => removeFromCart(item._id)}>Delete</button>
        </div>
      </div>
      <div className="ci-price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
    </div>
  );
}
