import { useState } from 'react';

export default function AddressForm({ onSubmit, initial = {} }) {
  const [form, setForm] = useState({
    fullName: initial.fullName || '', phone: initial.phone || '',
    addressLine1: initial.addressLine1 || '', addressLine2: initial.addressLine2 || '',
    city: initial.city || '', state: initial.state || '',
    pincode: initial.pincode || '', country: 'India'
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit} className="address-form" style={{ display: 'grid', gap: '12px', maxWidth: '500px' }}>
      <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Shipping Address</h3>
      <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required style={inputStyle} />
      <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required style={inputStyle} />
      <input name="addressLine1" placeholder="Address Line 1" value={form.addressLine1} onChange={handleChange} required style={inputStyle} />
      <input name="addressLine2" placeholder="Address Line 2 (Optional)" value={form.addressLine2} onChange={handleChange} style={inputStyle} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} required style={inputStyle} />
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} required style={inputStyle} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} required style={inputStyle} />
        <input name="country" value="India" disabled style={{ ...inputStyle, background: '#f0f0f0' }} />
      </div>
      <button type="submit" className="btn-amazon" style={{ marginTop: '8px' }}>Use this address</button>
    </form>
  );
}

const inputStyle = { padding: '10px 12px', border: '1px solid #a6a6a6', borderRadius: '4px', fontSize: '14px', outline: 'none', width: '100%' };
