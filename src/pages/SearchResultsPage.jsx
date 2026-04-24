import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import './SearchResultsPage.css';

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('newest');
  const [priceRange, setPriceRange] = useState('');

  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const deals = params.get('deals') || '';

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const queryParams = { search: q, category, sort, limit: 24 };
        if (deals) queryParams.deals = true;
        if (priceRange) {
          const [min, max] = priceRange.split('-');
          if (min) queryParams.minPrice = min;
          if (max) queryParams.maxPrice = max;
        }
        const { data } = await getProducts(queryParams);
        setProducts(data.products);
        setTotal(data.total);
      } catch { setProducts([]); }
      setLoading(false);
    };
    load();
  }, [q, category, deals, sort, priceRange]);

  return (
    <div className="search-page container page-wrapper">
      <div className="sp-layout">
        <aside className="sp-sidebar">
          <h3>Filters</h3>
          <div className="sp-filter">
            <h4>Price</h4>
            {['', '0-500', '500-1000', '1000-5000', '5000-20000', '20000-'].map(r => (
              <label key={r}><input type="radio" name="price" checked={priceRange === r} onChange={() => setPriceRange(r)} />
                {r === '' ? 'All' : r === '20000-' ? '₹20,000+' : `₹${r.split('-')[0]} - ₹${r.split('-')[1]}`}
              </label>
            ))}
          </div>
        </aside>
        <main className="sp-main">
          <div className="sp-topbar">
            <p className="sp-count">{total} results{q && ` for "${q}"`}{category && ` in ${category}`}</p>
            <select className="sp-sort" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Avg. Rating</option>
              <option value="discount">Discount</option>
            </select>
          </div>
          {loading ? <Loader /> : products.length > 0 ? (
            <div className="product-grid">{products.map(p => <ProductCard key={p._id} product={p} />)}</div>
          ) : <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>No products found.</p>}
        </main>
      </div>
    </div>
  );
}
