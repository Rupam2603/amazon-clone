import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const handleSubmit = (e) => { e.preventDefault(); if (q.trim()) navigate(`/search?q=${encodeURIComponent(q)}`); };
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', maxWidth: '600px', margin: '0 auto' }}>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search Amazon.in" style={{ flex: 1, padding: '10px 14px', border: '2px solid var(--amazon-orange)', borderRight: 'none', borderRadius: '4px 0 0 4px', fontSize: '15px', outline: 'none' }} />
      <button type="submit" style={{ background: 'var(--amazon-orange)', border: '2px solid var(--amazon-orange)', borderRadius: '0 4px 4px 0', padding: '0 16px', cursor: 'pointer' }}><FiSearch size={20} /></button>
    </form>
  );
}
