import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle, RefreshCw, XCircle } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    q: "Which AWS service is designed to distribute incoming application traffic across multiple targets, such as EC2 instances?",
    options: [
      "Amazon Route 53",
      "AWS Elastic Load Balancing (ELB)",
      "AWS API Gateway",
      "Amazon CloudFront"
    ],
    answer: 1
  },
  {
    id: 2,
    q: "What is the primary benefit of deploying resources across multiple Availability Zones (AZs) in AWS?",
    options: [
      "Vastly reduced network latency",
      "High availability and fault tolerance",
      "Cheaper billing rates",
      "Automated code deployments"
    ],
    answer: 1
  },
  {
    id: 3,
    q: "Which AWS storage class provides the lowest-cost option for long-term archiving of infrequently accessed data?",
    options: [
      "Amazon EBS General Purpose SSD",
      "Amazon EFS Standard",
      "Amazon S3 Glacier Flexible Retrieval",
      "Amazon DynamoDB Storage"
    ],
    answer: 2
  },
  {
    id: 4,
    q: "Under the AWS Shared Responsibility Model, which of the following is a direct responsibility of the customer?",
    options: [
      "Physical security of global data center locations",
      "Configuring firewall rules (Security Groups) and patching EC2 operating systems",
      "Disposal of decommissioning storage hardware",
      "Hypervisor virtualization layer maintenance"
    ],
    answer: 1
  },
  {
    id: 5,
    q: "Which AWS billing tool helps you estimate costs for resources before you launch them?",
    options: [
      "AWS Pricing Calculator",
      "AWS CloudTrail",
      "AWS Systems Manager",
      "AWS Trusted Advisor"
    ],
    answer: 0
  }
];

export default function ExamSection({ course, onExamComplete }) {
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  const startExam = () => {
    setExamStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizFinished(false);
    setScore(0);
  };

  const handleSelectOption = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIndex
    });
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishExam();
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const finishExam = () => {
    let correctCount = 0;
    QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / QUESTIONS.length) * 100);
    setScore(finalScore);
    setQuizFinished(true);
    onExamComplete(finalScore);
  };

  if (course.examAttempted && !examStarted) {
    const passed = course.examScore >= 80;
    return (
      <div className="exam-box" style={{ borderStyle: 'solid', borderColor: passed ? 'var(--success)' : 'var(--danger)' }}>
        <Award size={40} className="exam-icon" style={{ color: passed ? 'var(--success)' : 'var(--danger)' }} />
        <div className="exam-title">
          {passed ? "Certification Exam Passed!" : "Exam Attempt Failed"}
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
          Your Score: <strong>{course.examScore}%</strong> (Passing Requirement: 80%)
        </p>
        
        {passed ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', color: 'var(--success)', fontSize: '13px', fontWeight: 600 }}>
            <CheckCircle size={16} />
            <span>Requirements Met. Certificate Unlocked!</span>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', color: 'var(--danger)', fontSize: '13px', fontWeight: 600, marginBottom: '16px' }}>
              <XCircle size={16} />
              <span>Score is less than 80%. Retake required.</span>
            </div>
            <button className="btn-primary" onClick={startExam} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
              <RefreshCw size={14} />
              <span>Retake Exam</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (examStarted && !quizFinished) {
    const q = QUESTIONS[currentQuestionIndex];
    const isSelected = selectedAnswers[currentQuestionIndex] !== undefined;
    
    return (
      <div className="quiz-container">
        <div className="quiz-header">
          <div className="exam-title" style={{ margin: 0, fontSize: '14px' }}>AWS Certification Exam</div>
          <div className="quiz-progress">Question {currentQuestionIndex + 1} of {QUESTIONS.length}</div>
        </div>

        <div className="quiz-question-box">
          <div className="quiz-question">{q.q}</div>
          <div className="quiz-options">
            {q.options.map((opt, optIdx) => (
              <button
                key={optIdx}
                className={`quiz-option-btn ${selectedAnswers[currentQuestionIndex] === optIdx ? 'selected' : ''}`}
                onClick={() => handleSelectOption(optIdx)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-actions">
          <button 
            className="btn-secondary" 
            onClick={prevQuestion} 
            disabled={currentQuestionIndex === 0}
            style={{ opacity: currentQuestionIndex === 0 ? 0.5 : 1 }}
          >
            Previous
          </button>
          
          <button 
            className="btn-primary" 
            onClick={nextQuestion} 
            disabled={!isSelected}
            style={{ opacity: !isSelected ? 0.5 : 1 }}
          >
            {currentQuestionIndex === QUESTIONS.length - 1 ? "Submit Exam" : "Next Question"}
          </button>
        </div>
      </div>
    );
  }

  if (quizFinished) {
    const passed = score >= 80;
    return (
      <div className="exam-box" style={{ borderStyle: 'solid', borderColor: passed ? 'var(--success)' : 'var(--danger)' }}>
        <Award size={40} className="exam-icon" style={{ color: passed ? 'var(--success)' : 'var(--danger)' }} />
        <div className="exam-title">
          {passed ? "Congratulations! You Passed!" : "Exam Incomplete / Failed"}
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Final Score: <strong>{score}%</strong> (Required: 80% to pass)
        </p>
        {!passed && (
          <button className="btn-primary" onClick={startExam} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
            <RefreshCw size={14} />
            <span>Try Again</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="exam-box">
      <BookOpen size={40} className="exam-icon" />
      <div className="exam-title">Certification Assessment</div>
      <p className="exam-rules">
        This exam consists of 5 multiple-choice questions covering core syllabus areas.
        A score of <strong>80% or higher</strong> is required to pass and unlock the course certificate.
      </p>
      <button className="btn-primary" onClick={startExam}>
        Begin Exam
      </button>
    </div>
  );
}
