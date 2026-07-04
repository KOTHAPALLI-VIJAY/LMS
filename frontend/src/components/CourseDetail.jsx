import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Clock, FileText, CheckSquare, Award, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { checkCourseCompletion } from '../services/api';
import ExamSection from './ExamSection';

export default function CourseDetail({ course, onBack, onUpdateProgress, onRequestCertificate, activeCertificate }) {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [errorState, setErrorState] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleSelfPacedSlider = (e) => {
    const value = parseInt(e.target.value);
    onUpdateProgress(course.id, { watchTimePercent: value });
    setErrorState(null); // Clear errors when progress updates
  };

  const handleAttendanceSlider = (e) => {
    const value = parseInt(e.target.value);
    onUpdateProgress(course.id, { 
      attendancePercent: value, 
      assignmentsSubmitted: course.assignmentsSubmitted 
    });
    setErrorState(null);
  };

  const handleAssignmentCheckbox = (e) => {
    const checked = e.target.checked;
    onUpdateProgress(course.id, { 
      attendancePercent: course.attendancePercent, 
      assignmentsSubmitted: checked 
    });
    setErrorState(null);
  };

  const handleExamScoreUpdate = (score) => {
    onUpdateProgress(course.id, { 
      examAttempted: true, 
      examScore: score 
    });
    setErrorState(null);
  };

  const triggerCertificateRequest = () => {
    setErrorState(null);
    setSuccessMsg(null);
    try {
      const cert = onRequestCertificate(course.id);
      setSuccessMsg("Success! Certificate issued successfully.");
    } catch (err) {
      if (err.name === "IncompleteCourseException") {
        setErrorState(err);
      } else {
        console.error(err);
      }
    }
  };

  const getTypeName = () => {
    switch(course.type) {
      case 'SELF_PACED': return 'Self-Paced Course';
      case 'INSTRUCTOR_LED': return 'Instructor-Led Course';
      case 'CERTIFICATION': return 'Certification Path';
      default: return 'Course';
    }
  };

  const getPercentage = () => {
    if (course.type === 'SELF_PACED') {
      return course.watchTimePercent;
    } else if (course.type === 'INSTRUCTOR_LED') {
      // average attendance and assignment submission progress for visual indicator
      const attendanceContrib = (course.attendancePercent / 100) * 80; // attendance capped at 80% weight
      const assignmentContrib = course.assignmentsSubmitted ? 20 : 0;
      return Math.round(attendanceContrib + assignmentContrib);
    } else if (course.type === 'CERTIFICATION') {
      return course.examAttempted ? course.examScore : 0;
    }
    return 0;
  };

  const { complete, reason } = checkCourseCompletion(course);
  const percentVal = getPercentage();

  return (
    <div className="course-detail-container">
      <div className="course-detail-left">
        <button className="btn-back" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back to Courses</span>
        </button>

        <div className="course-meta-header">
          <div className="course-meta-top">
            <span className={`course-type-badge badge-${course.type.toLowerCase()}`}>
              {getTypeName()}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <Clock size={14} />
              <span>{course.duration}</span>
            </span>
          </div>
          <h1 className="course-detail-title">{course.title}</h1>
          <p className="course-detail-desc">{course.description}</p>
        </div>

        {/* Custom Error Exception Alert Banner */}
        {errorState && (
          <div className="alert-banner">
            <AlertTriangle className="alert-icon" size={24} />
            <div className="alert-details">
              <div className="alert-title">{errorState.name}</div>
              <div className="alert-message">
                The application attempted to issue a completion certificate, but the server threw an exception because the requirements are not met.
              </div>
              <div className="alert-reason">
                {errorState.message}
              </div>
            </div>
          </div>
        )}

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="alert-banner" style={{ background: 'rgba(16, 185, 129, 0.08)', borderColor: 'var(--success)' }}>
            <CheckCircle className="alert-icon" style={{ color: 'var(--success)' }} size={24} />
            <div className="alert-details">
              <div className="alert-title" style={{ color: '#34d399' }}>Certificate Generated!</div>
              <div className="alert-message">
                {successMsg} Go to the <strong>Certificates</strong> tab to view or print your digital credential.
              </div>
            </div>
          </div>
        )}

        {/* Syllabus / Content Accordion */}
        <div style={{ marginTop: '12px' }}>
          <h2 style={{ fontSize: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={16} className="brand-icon" />
            <span>Syllabus Content</span>
          </h2>

          <div className="lessons-accordion">
            <div className="accordion-section">
              <div className="accordion-header" onClick={() => toggleAccordion(0)}>
                <span className="accordion-title">
                  <span>01. Introduction & Setup Basics</span>
                </span>
                {activeAccordion === 0 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 0 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>1.1 Welcome to the Course & Course Overview</span>
                    </div>
                    <span className="content-item-duration">08:24</span>
                  </div>
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>1.2 Development Environment Configuration</span>
                    </div>
                    <span className="content-item-duration">15:10</span>
                  </div>
                </div>
              )}
            </div>

            <div className="accordion-section">
              <div className="accordion-header" onClick={() => toggleAccordion(1)}>
                <span className="accordion-title">
                  <span>02. Core Fundamentals & Implementation</span>
                </span>
                {activeAccordion === 1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 1 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>2.1 Variables, Syntax structure, and Compilation</span>
                    </div>
                    <span className="content-item-duration">22:45</span>
                  </div>
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>2.2 Class Inheritance & Abstract Methods</span>
                    </div>
                    <span className="content-item-duration">31:18</span>
                  </div>
                </div>
              )}
            </div>

            <div className="accordion-section">
              <div className="accordion-header" onClick={() => toggleAccordion(2)}>
                <span className="accordion-title">
                  <span>03. Final Evaluations & Practical Assessments</span>
                </span>
                {activeAccordion === 2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 2 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>3.1 Final Assignment Briefing</span>
                    </div>
                    <span className="content-item-duration">10:00</span>
                  </div>
                  <div className="content-item">
                    <div className="content-item-left">
                      <FileText size={14} />
                      <span>3.2 Final Assessment preparation & Practice exam</span>
                    </div>
                    <span className="content-item-duration">45:00</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="course-detail-right">
        {/* Progress & Verification Service Card */}
        <div className="detail-right-card">
          <div className="progress-header" style={{ marginBottom: '8px' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Your Learning Progress</span>
            <span style={{ fontWeight: 700, color: complete ? 'var(--success)' : 'var(--primary)' }}>
              {percentVal}%
            </span>
          </div>

          <div className="progress-bar-container" style={{ height: '8px', marginBottom: '16px' }}>
            <div 
              className={`progress-bar-fill ${complete ? 'success' : ''}`} 
              style={{ width: `${percentVal}%` }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', marginBottom: '20px', textAlign: 'left' }}>
            <span className={`status-dot ${complete ? 'complete' : 'inprogress'}`} />
            <span style={{ color: 'var(--text-secondary)' }}>
              Status: <strong>{complete ? 'Complete (Passed)' : 'In Progress'}</strong>
            </span>
          </div>

          {/* Certificate Action Button */}
          {activeCertificate ? (
            <button className="btn-primary" onClick={triggerCertificateRequest} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#d4af37', borderColor: '#d4af37' }}>
              <Award size={16} />
              <span>View Issued Certificate</span>
            </button>
          ) : (
            <button className="btn-primary" onClick={triggerCertificateRequest} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Award size={16} />
              <span>Request Course Certificate</span>
            </button>
          )}
        </div>

        {/* Progress Simulator Tool - High Fidelity Sandbox */}
        <div className="progress-updater-card">
          <div className="progress-updater-header">
            <div className="updater-title">
              <span>Progress Simulator</span>
            </div>
            <span className="live-badge">Sandbox</span>
          </div>

          {course.type === 'SELF_PACED' && (
            <div className="updater-field">
              <label>Watch Time Percentage ({course.watchTimePercent}%)</label>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', textAlign: 'left' }}>
                Self-Paced courses require 100% watch-time to complete. Drag slider to simulate course lectures watched.
              </p>
              <div className="range-input-container">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={course.watchTimePercent} 
                  onChange={handleSelfPacedSlider}
                />
                <span className="range-val">{course.watchTimePercent}%</span>
              </div>
            </div>
          )}

          {course.type === 'INSTRUCTOR_LED' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="updater-field">
                <label>Attendance Percentage ({course.attendancePercent}%)</label>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', textAlign: 'left' }}>
                  Instructor-Led courses require a minimum of 80% attendance to pass.
                </p>
                <div className="range-input-container">
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={course.attendancePercent} 
                    onChange={handleAttendanceSlider}
                  />
                  <span className="range-val">{course.attendancePercent}%</span>
                </div>
              </div>

              <div className="updater-field" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  id="assignmentSubmitCheck" 
                  checked={course.assignmentsSubmitted} 
                  onChange={handleAssignmentCheckbox}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <label htmlFor="assignmentSubmitCheck" style={{ cursor: 'pointer', fontWeight: 600 }}>Submit Final Assignment</label>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Instructor-Led courses require assignment submission.</span>
                </div>
              </div>
            </div>
          )}

          {course.type === 'CERTIFICATION' && (
            <div className="updater-field">
              <label style={{ marginBottom: '8px' }}>Certification Exam</label>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px', textAlign: 'left' }}>
                Certification paths require you to pass a 5-question exam with a score of 80% or above.
              </p>
              <ExamSection 
                course={course} 
                onExamComplete={handleExamScoreUpdate} 
              />
            </div>
          )}
        </div>

        {/* Instructor Profile Card */}
        <div className="detail-right-card">
          <div className="instructor-header">
            <div className="instructor-avatar">
              {course.instructor.name.charAt(0)}
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="instructor-name">{course.instructor.name}</div>
              <div className="instructor-role">{course.instructor.role}</div>
            </div>
          </div>
          <p className="instructor-bio">{course.instructor.bio}</p>
        </div>
      </div>
    </div>
  );
}
