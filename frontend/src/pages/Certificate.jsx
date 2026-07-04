import React, { useEffect, useState } from 'react';
import { certificateAPI } from '../services/api';
import { Award, Calendar, ExternalLink } from 'lucide-react';

export default function Certificate() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.name) {
      certificateAPI.getUserCertificates(user.name)
        .then(res => {
          setCerts(res.data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user.name]);

  if (loading) return <div className="loading-state">Loading certificates...</div>;

  return (
    <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="section-header-flex">
        <h2>My Certificates</h2>
        <p style={{ color: 'var(--text-secondary)' }}>View and download your earned credentials.</p>
      </div>

      {certs.length === 0 ? (
        <div className="empty-state glass-panel" style={{ marginTop: '32px' }}>
          <Award size={64} className="empty-icon" color="var(--primary)" />
          <h3>No certificates yet</h3>
          <p>Complete a course's specific requirements to earn your first certificate.</p>
        </div>
      ) : (
        <div className="cert-grid" style={{ marginTop: '32px' }}>
          {certs.map(cert => (
            <div key={cert.certificateId} className="cert-card interactive">
              <Award size={48} className="cert-icon" />
              <div className="cert-title">Certificate of Completion</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '16px' }}>This certifies that</div>
              <div className="cert-name gradient-text">{cert.studentName}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>has successfully completed</div>
              <div className="cert-course">{cert.courseName}</div>
              
              <div className="cert-footer">
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14}/> {cert.issueDate}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'monospace' }}>ID: {cert.certificateNumber}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
