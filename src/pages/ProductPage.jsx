import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/products';
import { useCart } from '../context/CartContext';
import StarRating from '../components/StarRating';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import './ProductPage.css';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [mainImg, setMainImg] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      try { const { data } = await getProductById(id); setProduct(data); }
      catch { toast.error('Failed to load product'); }
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <div className="container page-wrapper"><h2>Product not found</h2></div>;

  const discountPct = product.mrp > 0 ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const handleAdd = () => { addToCart(product, qty); toast.success('Added to cart!'); };

  return (
    <div className="product-page container page-wrapper">
      <div className="pp-grid">
        <div className="pp-images">
          <div className="pp-thumbs">
            {product.images?.map((img, i) => (
              <img key={i} src={img} className={`pp-thumb ${i === mainImg ? 'active' : ''}`} onClick={() => setMainImg(i)} alt="" />
            ))}
          </div>
          <div className="pp-main-img">
            <img src={product.images?.[mainImg] || ''} alt={product.title} />
          </div>
        </div>
        <div className="pp-details">
          <h1 className="pp-title">{product.title}</h1>
          <p className="pp-brand">by <a href="#">{product.brand}</a></p>
          <StarRating rating={product.rating} count={product.numReviews} size={18} />
          <div className="pp-price-box">
            {discountPct > 0 && <span className="discount">-{discountPct}%</span>}
            <span className="price"><span className="price-symbol">₹</span><span className="price-whole">{product.price?.toLocaleString('en-IN')}</span></span>
          </div>
          {product.mrp > product.price && <p className="pp-mrp">M.R.P.: <span className="mrp">₹{product.mrp?.toLocaleString('en-IN')}</span></p>}
          {product.isPrime && <p className="prime-badge" style={{ marginTop: '8px' }}>✓ Prime FREE Delivery</p>}
          <p className="pp-desc">{product.description}</p>
        </div>
        <div className="pp-buy-box">
          <p className="pp-buy-price">₹{product.price?.toLocaleString('en-IN')}</p>
          {product.isPrime && <p className="prime-badge">✓ Prime FREE Delivery</p>}
          <p className="pp-stock" style={{ color: product.stock > 0 ? 'var(--amazon-green)' : 'var(--amazon-red)' }}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </p>
          {product.stock > 0 && (
            <>
              <div className="pp-qty">
                <label>Qty:</label>
                <select value={qty} onChange={e => setQty(+e.target.value)}>
                  {[...Array(Math.min(10, product.stock))].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                </select>
              </div>
              <button className="btn-amazon pp-add" onClick={handleAdd}>Add to Cart</button>
              <button className="btn-amazon-orange pp-buy">Buy Now</button>
            </>
          )}
          <div className="pp-seller">Sold by <strong>{product.seller}</strong></div>
        </div>
      </div>
    </div>
  );
}
