import React from 'react';
import { X, Award, Printer, ShieldCheck } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '850px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
            <Award size={18} className="brand-icon" style={{ color: '#d4af37' }} />
            <span>Course Completion Certificate</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '24px', backgroundColor: 'var(--bg-darker)' }}>
          <div className="printable-certificate" id="lms-certificate-print">
            <div className="certificate-inner-border">
              <div className="cert-header">Certificate of Completion</div>
              
              <div className="cert-main-title">EduNexus Academy</div>
              
              <div className="cert-recipient-label">This credential is proudly presented to</div>
              <div className="cert-recipient-name">{certificate.learnerName}</div>
              
              <div className="cert-desc">
                for successfully fulfilling all academic curriculum requirements and passing final examinations for the study course
                <br />
                <strong style={{ fontSize: '16px', display: 'inline-block', marginTop: '8px', color: 'var(--bg-darker)' }}>
                  {certificate.courseTitle}
                </strong>
              </div>

              <div className="cert-footer-row">
                <div className="cert-sig-block">
                  <div style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', color: '#333', marginBottom: '4px' }}>
                    S. Jenkins
                  </div>
                  <div className="cert-sig-line"></div>
                  <div className="cert-sig-title">Director of Education</div>
                </div>

                <div className="cert-gold-seal">
                  <div className="cert-seal-ribbon-left"></div>
                  <div className="cert-seal-ribbon-right"></div>
                  <div className="cert-seal-inner">
                    Official
                    <br />
                    Seal
                  </div>
                </div>

                <div className="cert-sig-block">
                  <div style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', color: '#333', marginBottom: '4px' }}>
                    J. Anderson
                  </div>
                  <div className="cert-sig-line"></div>
                  <div className="cert-sig-title">Course Instructor</div>
                </div>
              </div>

              <div className="cert-meta">
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={12} style={{ color: '#c5a059' }} /> 
                  ID: {certificate.id}
                </span>
                <span>Issue Date: {certificate.issueDate}</span>
                <span style={{ fontFamily: 'monospace' }}>UUID: {certificate.verificationUuid}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Close</button>
          <button className="btn-primary" onClick={handlePrint} style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#d4af37', borderColor: '#d4af37' }}>
            <Printer size={16} />
            <span>Print Certificate</span>
          </button>
        </div>
      </div>
    </div>
  );
}
