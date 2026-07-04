import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, Settings } from 'lucide-react';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/courses?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="app-header">
      <form className="header-search" onSubmit={handleSearch}>
        <Search size={16} color="var(--text-muted)" />
        <input
          type="text"
          placeholder="Search courses..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      <div className="header-actions">
        <Link to="/profile" className="user-profile-widget" style={{ cursor: 'pointer', textDecoration: 'none' }}>
          <div className="avatar" title={user.name}>
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info-widget" style={{ textAlign: 'left' }}>
            <span className="user-name-widget">{user.name || 'Learner'}</span>
            <span className="user-role-widget">{user.role || 'ROLE_STUDENT'}</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
