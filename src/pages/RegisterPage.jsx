import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [formError, setFormError] = useState('');
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPw) { setFormError('Passwords do not match'); return; }
    setFormError('');
    try { await register(name, email, password); navigate('/'); } catch {}
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo"><img src="/images/amazon-logo.png" alt="Amazon.in" className="auth-logo-img" /></Link>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        {(error || formError) && <div className="auth-error">{formError || error}</div>}
        <label>Your name<input type="text" value={name} onChange={e => setName(e.target.value)} required /></label>
        <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters" /></label>
        <label>Re-enter password<input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} required /></label>
        <button type="submit" className="btn-amazon" disabled={loading}>{loading ? 'Creating...' : 'Create your Amazon account'}</button>
        <p className="auth-terms">By creating an account, you agree to Amazon's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.</p>
        <p className="auth-signin">Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}
