import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import AddressForm from '../components/AddressForm';
import { toast } from 'react-toastify';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(user?.addresses?.[0] || null);
  const [payment, setPayment] = useState('card');

  const shipping = cartTotal > 499 ? 0 : 40;
  const tax = Math.round(cartTotal * 0.18);
  const total = cartTotal + shipping + tax;

  const handleAddress = (addr) => { setAddress(addr); setStep(2); };

  const handlePlaceOrder = () => {
    toast.success('Order placed successfully! 🎉');
    clearCart();
    navigate('/orders');
  };

  if (items.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="checkout-page container page-wrapper">
      <h1 className="co-title">Checkout</h1>
      <div className="co-layout">
        <div className="co-steps">
          <div className={`co-step ${step >= 1 ? 'active' : ''}`}>
            <h2>1. Delivery Address</h2>
            {step === 1 ? <AddressForm onSubmit={handleAddress} initial={address || {}} /> :
              address && <div className="co-addr-done"><p>{address.fullName}, {address.addressLine1}, {address.city}, {address.state} - {address.pincode}</p><button onClick={() => setStep(1)}>Change</button></div>}
          </div>
          <div className={`co-step ${step >= 2 ? 'active' : ''}`}>
            <h2>2. Payment Method</h2>
            {step >= 2 && (
              <div className="co-payment">
                {['card', 'upi', 'cod'].map(m => (
                  <label key={m}><input type="radio" name="payment" value={m} checked={payment === m} onChange={() => setPayment(m)} />
                    {m === 'card' ? '💳 Credit/Debit Card' : m === 'upi' ? '📱 UPI' : '💵 Cash on Delivery'}
                  </label>
                ))}
                {step === 2 && <button className="btn-amazon" onClick={() => setStep(3)} style={{ marginTop: '12px' }}>Continue</button>}
              </div>
            )}
          </div>
          <div className={`co-step ${step >= 3 ? 'active' : ''}`}>
            <h2>3. Review & Place Order</h2>
            {step === 3 && (
              <div className="co-review">
                {items.map(i => (
                  <div key={i._id} className="co-item"><span>{i.title} × {i.quantity}</span><span>₹{(i.price * i.quantity).toLocaleString('en-IN')}</span></div>
                ))}
                <button className="btn-amazon-orange co-place-btn" onClick={handlePlaceOrder}>Place your order</button>
              </div>
            )}
          </div>
        </div>
        <div className="co-summary">
          <h3>Order Summary</h3>
          <div className="co-row"><span>Items:</span><span>₹{cartTotal.toLocaleString('en-IN')}</span></div>
          <div className="co-row"><span>Delivery:</span><span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
          <div className="co-row"><span>Tax (GST 18%):</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
          <div className="co-row co-total"><span>Order Total:</span><span>₹{total.toLocaleString('en-IN')}</span></div>
        </div>
      </div>
    </div>
  );
}
