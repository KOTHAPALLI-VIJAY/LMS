import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { courseAPI } from '../services/api';
import { Clock, User as UserIcon, Search } from 'lucide-react';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get('search') || '';

  useEffect(() => {
    courseAPI.getAll(user.id).then(res => {
      setCourses(res.data);
      setLoading(false);
    });
  }, [user.id]);

  const getPatternClass = (type) => {
    if (type === 'SelfPaced') return 'pattern-java';
    if (type === 'InstructorLed') return 'pattern-spring';
    if (type === 'Certification') return 'pattern-aws';
    return 'pattern-google';
  };

  const getTypeLabel = (type) => {
    if (type === 'SelfPaced') return '🎬 Self-Paced';
    if (type === 'InstructorLed') return '👨‍🏫 Instructor-Led';
    if (type === 'Certification') return '🏆 Certification';
    return type;
  };

  if (loading) return <div className="loading-state">Loading catalog...</div>;

  const filtered = searchQuery
    ? courses.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.instructor?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : courses;

  return (
    <div className="courses-catalog">
      <div className="section-header-flex">
        <div>
          <h2>Course Catalog</h2>
          {searchQuery && <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>Showing results for: <strong style={{ color: 'var(--primary)' }}>"{searchQuery}"</strong> ({filtered.length} found)</p>}
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>Discover new skills and accelerate your career.</p>
      </div>
      
      <div className="courses-grid-view">
        {filtered.length === 0 ? (
          <div className="empty-state glass-panel" style={{ gridColumn: '1 / -1' }}>
            <Search size={48} className="empty-icon" />
            <h3>No courses found</h3>
            <p>Try a different search term or browse all courses.</p>
            <Link to="/courses" className="btn-primary">Browse All</Link>
          </div>
        ) : filtered.map(course => (
          <Link to={`/courses/${course.id}`} key={course.id} className="course-card glass-panel interactive">
            <div className={`course-card-image ${getPatternClass(course.type)}`}>
              <span className="course-badge">{getTypeLabel(course.type)}</span>
              {course.enrolled && course.completed && (
                <span className="course-badge" style={{ top: 'auto', bottom: 16, background: 'var(--success)' }}>Completed</span>
              )}
              {course.enrolled && !course.completed && (
                <span className="course-badge" style={{ top: 'auto', bottom: 16, background: 'var(--primary)' }}>{course.progressPercentage || 0}% Progress</span>
              )}
            </div>
            <div className="course-card-content">
              <h3 className="course-card-title">{course.title}</h3>
              <p className="course-card-desc">{course.description}</p>
              
              <div className="course-card-footer">
                <div className="instructor-info">
                  <UserIcon size={14} />
                  <span>{course.instructor}</span>
                </div>
                <div className="instructor-info">
                  <Clock size={14} />
                  <span>{course.duration}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
