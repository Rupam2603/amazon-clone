import { Link } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import './SubNav.css';

const links = [
  { label: 'Fresh', to: '/search?category=Grocery' },
  { label: 'MX Player', to: '/' },
  { label: 'Sell', to: '/' },
  { label: 'Best Sellers', to: '/search' },
  { label: 'Today\'s Deals', to: '/search?deals=true' },
  { label: 'Mobiles', to: '/search?category=Smartphones' },
  { label: 'Customer Service', to: '/' },
  { label: 'Electronics', to: '/search?category=Electronics' },
  { label: 'Prime', to: '/', hasDropdown: true },
  { label: 'New Releases', to: '/search' },
];

export default function SubNav() {
  return (
    <nav className="subnav">
      <div className="subnav-inner">
        <div className="subnav-all"><FiMenu size={18} /><span>All</span></div>
        {links.map(l => (
          <Link key={l.label} to={l.to} className="subnav-link">
            {l.label} {l.hasDropdown && <span className="subnav-arrow">▼</span>}
          </Link>
        ))}
      </div>
    </nav>
  );
}
