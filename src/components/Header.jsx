import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiShoppingCart, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?q=${encodeURIComponent(search.trim())}&category=${category}`);
  };

  return (
    <header className="header">
      <div className="header-main">
        <Link to="/" className="header-logo">
          <img src="/images/amazon-logo.svg" alt="Amazon.in" className="logo-img" />
        </Link>

        <div className="header-location" onClick={() => navigate('/account')}>
          <FiMapPin size={18} className="loc-icon" />
          <div className="loc-text-wrap">
            <span className="loc-small">Delivering to Mumbai 400001</span>
            <span className="loc-bold">Update location</span>
          </div>
        </div>

        <form className="header-search" onSubmit={handleSearch}>
          <select className="search-category" value={category} onChange={e => setCategory(e.target.value)}>
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home & Kitchen</option>
            <option>Books</option>
            <option>Beauty</option>
            <option>Toys</option>
            <option>Sports</option>
            <option>Grocery</option>
          </select>
          <input className="search-input" type="text" placeholder="Search Amazon.in" value={search} onChange={e => setSearch(e.target.value)} />
          <button className="search-btn" type="submit"><FiSearch size={22} /></button>
        </form>

        <div className="header-actions">
          <div className="header-language">
            <span className="lang-flag">🇮🇳</span>
            <span className="lang-text act-bold">EN</span>
            <span className="lang-arrow">▼</span>
          </div>

          <div className="header-account" onClick={() => navigate(user ? '/account' : '/login')}>
            <span className="act-small">Hello, {user ? user.name.split(' ')[0] : 'sign in'}</span>
            <span className="act-bold">Account & Lists</span>
          </div>

          <div className="header-orders" onClick={() => navigate(user ? '/orders' : '/login')}>
            <span className="act-small">Returns</span>
            <span className="act-bold">& Orders</span>
          </div>

          {user && (
            <div className="header-logout" onClick={logout}>
              <span className="act-small">Sign</span>
              <span className="act-bold">Out</span>
            </div>
          )}

          <Link to="/cart" className="header-cart">
            <div className="cart-icon-wrap">
              <FiShoppingCart size={28} />
              <span className="cart-count">{cartCount}</span>
            </div>
            <span className="cart-text">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
