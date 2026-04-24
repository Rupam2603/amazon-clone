import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './CartPage.css';

export default function CartPage() {
  const { items, cartTotal, cartCount, clearCart } = useCart();

  return (
    <div className="cart-page container page-wrapper">
      <div className="cp-layout">
        <div className="cp-items">
          <div className="cp-header">
            <h1>Shopping Cart</h1>
            {items.length > 0 && <button className="cp-clear" onClick={clearCart}>Deselect all items</button>}
          </div>
          {items.length === 0 ? (
            <div className="cp-empty">
              <img src="/images/empty-cart.png" alt="Empty Cart" className="cp-empty-img" />
              <h2>Your Amazon Cart is empty</h2>
              <p>Your shopping cart is waiting. Give it purpose — fill it with groceries, clothing, electronics, and more.</p>
              <Link to="/" className="btn-amazon">Continue Shopping</Link>
            </div>
          ) : (
            <>
              <p className="cp-price-label">Price</p>
              {items.map(item => <CartItem key={item._id} item={item} />)}
              <div className="cp-items-total">
                Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}): <strong>₹{cartTotal.toLocaleString('en-IN')}</strong>
              </div>
            </>
          )}
        </div>
        {items.length > 0 && (
          <div className="cp-summary">
            <p className="cp-subtotal">Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}): <strong>₹{cartTotal.toLocaleString('en-IN')}</strong></p>
            <label className="cp-gift"><input type="checkbox" /> This order contains a gift</label>
            <Link to="/checkout" className="btn-amazon cp-checkout-btn">Proceed to Buy</Link>
            <div className="cp-secure">🔒 Secure transaction</div>
          </div>
        )}
      </div>
    </div>
  );
}
