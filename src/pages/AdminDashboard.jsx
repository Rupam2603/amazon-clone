import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../api/products';
import { getAllOrders } from '../api/orders';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [pRes, oRes] = await Promise.all([getProducts({ limit: 50 }), getAllOrders()]);
        setProducts(pRes.data.products);
        setOrders(oRes.data);
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await deleteProduct(id); setProducts(p => p.filter(x => x._id !== id)); toast.success('Product deleted'); }
    catch { toast.error('Failed to delete'); }
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-page container page-wrapper">
      <h1>Admin Dashboard</h1>
      <div className="admin-stats">
        <div className="stat-card"><h3>{products.length}</h3><p>Products</p></div>
        <div className="stat-card"><h3>{orders.length}</h3><p>Orders</p></div>
        <div className="stat-card"><h3>₹{orders.reduce((s, o) => s + (o.totalPrice || 0), 0).toLocaleString('en-IN')}</h3><p>Revenue</p></div>
      </div>
      <div className="admin-tabs">
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>Products</button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>Orders</button>
      </div>
      {tab === 'products' && (
        <table className="admin-table">
          <thead><tr><th>Image</th><th>Title</th><th>Price</th><th>Stock</th><th>Category</th><th>Actions</th></tr></thead>
          <tbody>{products.map(p => (
            <tr key={p._id}>
              <td><img src={p.images?.[0] || ''} alt="" style={{ width: 50, height: 50, objectFit: 'contain' }} /></td>
              <td>{p.title?.substring(0, 40)}...</td>
              <td>₹{p.price?.toLocaleString('en-IN')}</td>
              <td>{p.stock}</td>
              <td>{p.category}</td>
              <td><button className="admin-del" onClick={() => handleDelete(p._id)}>Delete</button></td>
            </tr>
          ))}</tbody>
        </table>
      )}
      {tab === 'orders' && (
        <table className="admin-table">
          <thead><tr><th>Order ID</th><th>User</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>{orders.map(o => (
            <tr key={o._id}>
              <td>#{o._id?.slice(-8)}</td>
              <td>{o.user?.name || 'N/A'}</td>
              <td>₹{o.totalPrice?.toLocaleString('en-IN')}</td>
              <td><span className={`op-status op-${o.status}`}>{o.status}</span></td>
              <td>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
            </tr>
          ))}</tbody>
        </table>
      )}
    </div>
  );
}
