import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api/orders';
import Loader from '../components/Loader';
import './OrdersPage.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try { const { data } = await getMyOrders(); setOrders(data); }
      catch {}
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="orders-page container page-wrapper">
      <h1>Your Orders</h1>
      {orders.length === 0 ? (
        <div className="op-empty">
          <p>You haven't placed any orders yet.</p>
          <Link to="/" className="btn-amazon">Start Shopping</Link>
        </div>
      ) : orders.map(order => (
        <div key={order._id} className="op-card">
          <div className="op-header">
            <div><span className="op-label">ORDER PLACED</span><span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span></div>
            <div><span className="op-label">TOTAL</span><span>₹{order.totalPrice?.toLocaleString('en-IN')}</span></div>
            <div><span className="op-label">STATUS</span><span className={`op-status op-${order.status}`}>{order.status}</span></div>
            <div className="op-id">#{order._id?.slice(-8)}</div>
          </div>
          <div className="op-items">
            {order.items?.map((item, i) => (
              <div key={i} className="op-item">
                <img src={item.image || ''} alt={item.title} />
                <div><p className="op-item-title">{item.title}</p><p>Qty: {item.quantity} · ₹{item.price?.toLocaleString('en-IN')}</p></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
