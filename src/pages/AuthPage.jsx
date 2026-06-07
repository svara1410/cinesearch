import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginUser, registerUser } from '../api';

export default function AuthPage({ onSuccess }) {
  const { login }          = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm]       = useState({ name: '', email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const data = isLogin
        ? await loginUser(form.email, form.password)
        : await registerUser(form.name, form.email, form.password);

      if (data.token) {
        login(data, data.token);
        onSuccess && onSuccess();
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch {
      setError('Network error. Is the server running?');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-logo">◈ CineSearch</div>
        <h2 className="auth-title">{isLogin ? 'Welcome back' : 'Create account'}</h2>
        <p className="auth-sub">{isLogin ? 'Login to sync your watchlist & favourites' : 'Sign up to save your movies across devices'}</p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={submit}>
          {!isLogin && (
            <div className="auth-field">
              <label>Full Name</label>
              <input name="name" type="text" placeholder="Svara Chheda"
                value={form.name} onChange={handle} required />
            </div>
          )}
          <div className="auth-field">
            <label>Email</label>
            <input name="email" type="email" placeholder="you@email.com"
              value={form.email} onChange={handle} required />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input name="password" type="password" placeholder="Min 6 characters"
              value={form.password} onChange={handle} required minLength={6} />
          </div>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? <span className="spinner" /> : (isLogin ? 'Login' : 'Create Account')}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => { setIsLogin(p => !p); setError(''); }}>
            {isLogin ? ' Sign up' : ' Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
