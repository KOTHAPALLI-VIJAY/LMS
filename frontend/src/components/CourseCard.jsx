import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { checkCourseCompletion } from '../services/api';

export default function CourseCard({ course, onClick }) {
  const getTypeName = () => {
    switch(course.type) {
      case 'SELF_PACED': return 'Self-Paced';
      case 'INSTRUCTOR_LED': return 'Instructor-Led';
      case 'CERTIFICATION': return 'Certification';
      default: return 'Course';
    }
  };

  const getPercentage = () => {
    if (course.type === 'SELF_PACED') {
      return course.watchTimePercent;
    } else if (course.type === 'INSTRUCTOR_LED') {
      const attendanceContrib = (course.attendancePercent / 100) * 80;
      const assignmentContrib = course.assignmentsSubmitted ? 20 : 0;
      return Math.round(attendanceContrib + assignmentContrib);
    } else if (course.type === 'CERTIFICATION') {
      return course.examAttempted ? course.examScore : 0;
    }
    return 0;
  };

  const { complete } = checkCourseCompletion(course);
  const percentVal = getPercentage();

  return (
    <div className="course-card" onClick={onClick}>
      <div className="course-card-top">
        <span className={`course-type-badge badge-${course.type.toLowerCase()}`}>
          {getTypeName()}
        </span>
        <div className="status-indicator">
          <span className={`status-dot ${complete ? 'complete' : 'inprogress'}`} />
          <span style={{ color: complete ? 'var(--success)' : 'var(--text-secondary)' }}>
            {complete ? 'Complete' : 'In Progress'}
          </span>
        </div>
      </div>

      <div style={{ textAlign: 'left' }}>
        <h3 className="course-card-title">{course.title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px' }}>
          <Clock size={12} />
          <span>{course.duration}</span>
          <span style={{ margin: '0 4px' }}>•</span>
          <span>By {course.instructor.name}</span>
        </div>
      </div>

      <div className="course-card-bottom">
        <div className="progress-header">
          <span>Course Completion</span>
          <span style={{ fontWeight: 700, color: complete ? 'var(--success)' : 'var(--text-primary)' }}>
            {percentVal}%
          </span>
        </div>
        <div className="progress-bar-container">
          <div 
            className={`progress-bar-fill ${complete ? 'success' : ''}`} 
            style={{ width: `${percentVal}%` }}
          />
        </div>
      </div>
    </div>
  );
}
