import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await login(email, password); navigate('/'); } catch {}
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo"><img src="/images/amazon-logo.png" alt="Amazon.in" className="auth-logo-img" /></Link>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Sign In</h1>
        {error && <div className="auth-error">{error}</div>}
        <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <button type="submit" className="btn-amazon" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        <p className="auth-terms">By continuing, you agree to Amazon's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.</p>
      </form>
      <div className="auth-divider"><span>New to Amazon?</span></div>
      <Link to="/register" className="auth-create-btn">Create your Amazon account</Link>
    </div>
  );
}
