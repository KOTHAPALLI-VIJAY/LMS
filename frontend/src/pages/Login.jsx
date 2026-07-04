import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { GraduationCap, Mail, KeyRound } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await authAPI.login({ email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      alert('Login failed. Check your credentials.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <GraduationCap className="brand-icon" size={28} />
          <h2 className="auth-title">Welcome Back</h2>
        </div>
        <form onSubmit={handleLogin}>
          <div className="auth-form-group">
            <label>Email Address</label>
            <div className="input-container">
              <Mail className="input-icon" size={16} />
              <input type="email" className="auth-input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          <div className="auth-form-group">
            <label>Password</label>
            <div className="input-container">
              <KeyRound className="input-icon" size={16} />
              <input type="password" className="auth-input" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
          </div>
          <button type="submit" className="btn-primary btn-full">Login</button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
