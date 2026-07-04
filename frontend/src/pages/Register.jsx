import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { GraduationCap, Mail, KeyRound, User } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await authAPI.register({ name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      alert('Registration failed.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <GraduationCap className="brand-icon" size={28} />
          <h2 className="auth-title">Create Account</h2>
        </div>
        <form onSubmit={handleRegister}>
          <div className="auth-form-group">
            <label>Full Name</label>
            <div className="input-container">
              <User className="input-icon" size={16} />
              <input type="text" className="auth-input" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          </div>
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
          <button type="submit" className="btn-primary btn-full">Register</button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
