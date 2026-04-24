import { Link } from 'react-router-dom';
import './CategoryCards.css';

const categories = [
  { 
    title: 'Up to 75% off | Electronics', 
    grid: true,
    items: [
      { name: 'Smartphones', img: '/images/products/smartphone.png' },
      { name: 'Laptops', img: '/images/products/laptop.png' },
      { name: 'Headphones', img: '/images/products/headphones.png' },
      { name: 'Accessories', img: '/images/products/smartwatch.png' }
    ],
    linkText: 'See all offers', 
    linkTo: '/search?category=Electronics' 
  },
  { 
    title: 'Revamp your home in style', 
    grid: true,
    items: [
      { name: 'Cookware', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'Mixers', img: 'https://images.unsplash.com/photo-1585515320310-259814833e62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'Fans', img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'Decor', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
    ],
    linkText: 'Explore all', 
    linkTo: '/search?category=Home %26 Kitchen' 
  },
  { 
    title: 'Starting ₹99 | Bestselling books', 
    img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    linkText: 'Shop now', 
    linkTo: '/search?category=Books' 
  },
  { 
    title: 'Latest styles | Clothing & shoes', 
    grid: true,
    items: [
      { name: 'Men\'s Clothing', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'T-Shirts', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
      { name: 'Watches', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
    ],
    linkText: 'Explore fashion', 
    linkTo: '/search?category=Fashion' 
  },
  { 
    title: 'Top rated | Beauty & personal care', 
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    linkText: 'See more', 
    linkTo: '/search?category=Beauty' 
  },
  { 
    title: 'Stay fit | Sports & fitness gear', 
    img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    linkText: 'Shop now', 
    linkTo: '/search?category=Sports' 
  },
  { 
    title: 'Fun for kids | Toys & games', 
    img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    linkText: 'See more', 
    linkTo: '/search?category=Toys' 
  },
  { 
    title: 'Fresh everyday | Groceries', 
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    linkText: 'Shop now', 
    linkTo: '/search?category=Grocery' 
  },
];

export default function CategoryCards() {
  return (
    <div className="category-cards container">
      <div className="category-grid">
        {categories.map((c, i) => (
          <div key={i} className="cat-card">
            <h2 className="cat-title">{c.title}</h2>
            {c.grid ? (
              <div className="cat-img-grid">
                {c.items.map((item, idx) => (
                  <Link key={idx} to={c.linkTo} className="cat-grid-item">
                    <img src={item.img} alt={item.name} />
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <Link to={c.linkTo} className="cat-img-wrap">
                <img src={c.img} alt={c.title} className="cat-img" />
              </Link>
            )}
            <Link to={c.linkTo} className="cat-link">{c.linkText}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
