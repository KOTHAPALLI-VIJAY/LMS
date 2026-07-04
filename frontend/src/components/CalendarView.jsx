import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Tag } from 'lucide-react';

const MOCK_EVENTS = [
  {
    id: 1,
    day: 3,
    title: "Live Lecture: Python Classes",
    time: "18:00 - 19:30",
    type: "lecture",
    color: "blue",
    course: "Python for Data Science"
  },
  {
    id: 2,
    day: 10,
    title: "Python Assignment 1 Submission Due",
    time: "23:59 Deadline",
    type: "assignment",
    color: "amber",
    course: "Python for Data Science"
  },
  {
    id: 3,
    day: 15,
    title: "AWS Practice Quiz & Review Session",
    time: "16:00 - 17:30",
    type: "lecture",
    color: "blue",
    course: "AWS Cloud Practitioner Certification"
  },
  {
    id: 4,
    day: 24,
    title: "Live Q&A: ML Support Vector Machines",
    time: "17:00 - 18:30",
    type: "lecture",
    color: "blue",
    course: "Machine Learning Foundations"
  },
  {
    id: 5,
    day: 28,
    title: "AWS Certification Exam Window Opens",
    time: "09:00 All Day",
    type: "exam",
    color: "purple",
    course: "AWS Cloud Practitioner Certification"
  }
];

export default function CalendarView() {
  const [currentMonth] = useState("July 2026");
  const [selectedDay, setSelectedDay] = useState(3); // Default to today (July 3rd, 2026)

  // Generate calendar days for July 2026 (Starts on a Wednesday, 31 days)
  const daysInMonth = 31;
  const startOffset = 3; // Sun, Mon, Tue are June offset days
  
  const cells = [];
  
  // June trailing days
  for (let i = 28; i <= 30; i++) {
    cells.push({ dayNum: i, current: false, month: 'June' });
  }
  
  // July days
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ dayNum: i, current: true, month: 'July' });
  }
  
  // August leading days
  for (let i = 1; i <= 8; i++) {
    cells.push({ dayNum: i, current: false, month: 'August' });
  }

  const getEventsForDay = (dayNum, isCurrentMonth) => {
    if (!isCurrentMonth) return [];
    return MOCK_EVENTS.filter(e => e.day === dayNum);
  };

  const activeEvents = MOCK_EVENTS.filter(e => e.day === selectedDay);

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <div className="calendar-header-title">
          <Calendar className="brand-icon" style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} size={20} />
          <span>{currentMonth}</span>
        </div>
        <div className="calendar-controls">
          <button className="calendar-nav-btn" disabled><ChevronLeft size={16} /></button>
          <button className="calendar-nav-btn" disabled><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="calendar-days-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(label => (
          <div key={label} className="calendar-day-label">{label}</div>
        ))}

        {cells.map((cell, idx) => {
          const dayEvents = getEventsForDay(cell.dayNum, cell.current);
          const isToday = cell.dayNum === 3 && cell.current;
          const isSelected = cell.dayNum === selectedDay && cell.current;
          
          return (
            <div 
              key={idx} 
              className={`calendar-cell ${!cell.current ? 'muted' : ''} ${isToday ? 'today' : ''}`}
              style={{
                borderColor: isSelected ? 'var(--primary)' : '',
                backgroundColor: isSelected ? 'rgba(99, 102, 241, 0.1)' : ''
              }}
              onClick={() => cell.current && setSelectedDay(cell.dayNum)}
            >
              <div className="calendar-cell-num">{cell.dayNum}</div>
              {dayEvents.length > 0 && (
                <div className="calendar-event-dots">
                  {dayEvents.map(e => (
                    <div key={e.id} className={`calendar-event-dot event-${e.color}`} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="calendar-details-list">
        <h3>Events on July {selectedDay}, 2026</h3>
        {activeEvents.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '10px' }}>No events scheduled for this day.</p>
        ) : (
          activeEvents.map(event => (
            <div key={event.id} className={`calendar-event-item ${event.color}`}>
              <div style={{ textAlign: 'left' }}>
                <div className="deadline-name">{event.title}</div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {event.time}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Tag size={12} /> {event.course}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
