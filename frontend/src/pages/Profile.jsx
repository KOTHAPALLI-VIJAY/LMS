import React from 'react';
import { User, Mail, Shield, BookOpen } from 'lucide-react';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <div className="section-header-flex">
        <h2>My Profile</h2>
      </div>

      <div className="glass-panel" style={{ padding: '40px', marginTop: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontWeight: 'bold', marginBottom: '24px', color: 'white' }}>
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>
        
        <h3 style={{ fontSize: '28px', marginBottom: '8px' }}>{user.name}</h3>
        <span className="badge-tag">{user.role}</span>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '40px', width: '100%', maxWidth: '400px', textAlign: 'left' }}>
          <div className="modern-input-group" style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: 0 }}>
            <User size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Full Name</div>
              <div style={{ fontWeight: '500' }}>{user.name}</div>
            </div>
          </div>
          
          <div className="modern-input-group" style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: 0 }}>
            <Mail size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Email Address</div>
              <div style={{ fontWeight: '500' }}>{user.email}</div>
            </div>
          </div>

          <div className="modern-input-group" style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: 0 }}>
            <Shield size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Account Role</div>
              <div style={{ fontWeight: '500' }}>{user.role}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
