import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, PlayCircle, ChevronRight, Star, BookOpen, Users, Award, Zap } from 'lucide-react';

const features = [
  { icon: <BookOpen size={28} />, title: 'Rich Course Library', desc: 'Three types of courses: Self-Paced, Instructor-Led, and Certification tracks tailored to every learning style.' },
  { icon: <Zap size={28} />, title: 'Smart Progress Tracking', desc: 'Polymorphic OOP engine tracks video watch time, attendance, assignments and exam scores uniquely per course type.' },
  { icon: <Award size={28} />, title: 'Verified Certificates', desc: 'Earn unique, verifiable certificates with UUID identifiers upon meeting course-specific completion thresholds.' },
  { icon: <Users size={28} />, title: 'Full Java Backend', desc: 'Powered by Spring Boot, Spring Security, JWT authentication, JPA and MySQL for enterprise-grade reliability.' },
];

export default function Landing() {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="brand-logo">
          <GraduationCap color="var(--primary)" size={28} />
          <span>EduNexus</span>
        </div>
        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>
        <div className="landing-auth-buttons">
          <Link to="/login" className="btn-secondary">Sign In</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="hero-content">
          <span className="badge-tag">
            <Star size={14} /> Java Full Stack Learning Platform
          </span>
          <h1 className="hero-title">
            Learn. Build. <span className="gradient-text">Excel.</span>
          </h1>
          <p className="hero-description">
            EduNexus is a modern Learning Management System built with Spring Boot & React.
            Enroll in courses, track granular progress, and earn verified certificates — all in one place.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn-primary btn-large">
              Start Learning Free
            </Link>
            <Link to="/login" className="btn-secondary btn-large" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlayCircle size={18} /> Sign In
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">Courses</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Course Types</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">JWT</span>
              <span className="stat-label">Secured Auth</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">OOP</span>
              <span className="stat-label">Polymorphism</span>
            </div>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="graphic-container">
            <div className="graphic-glow"></div>
            <div className="graphic-elements">
              <div className="graphic-icon">
                <GraduationCap size={40} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>EduNexus LMS</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center' }}>
                Spring Boot · React · MySQL · JWT
              </p>
            </div>
            <div className="floating-card c1">
              <Award size={20} color="var(--success)" />
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Certificate Earned!</span>
            </div>
            <div className="floating-card c2">
              <BookOpen size={20} color="var(--primary)" />
              <span style={{ fontSize: '13px', fontWeight: 600 }}>3 Courses Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '80px', background: 'var(--bg-dark)', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '40px', marginBottom: '16px' }}>
            Everything you need to <span className="gradient-text">succeed</span>
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '60px', fontSize: '18px' }}>
            Built with modern Java architecture and a premium React frontend
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {features.map((f, i) => (
              <div key={i} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '32px',
                transition: 'all 0.3s',
                cursor: 'default',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
              >
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '20px' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '40px', marginBottom: '20px' }}>Ready to start your journey?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '18px' }}>Join EduNexus and take your skills to the next level.</p>
        <Link to="/register" className="btn-primary btn-large" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          Create Free Account <ChevronRight size={20} />
        </Link>
      </section>
    </div>
  );
}
