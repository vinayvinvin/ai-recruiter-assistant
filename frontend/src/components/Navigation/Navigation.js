import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ConfigStatusBadge from '../ConfigStatusBadge/ConfigStatusBadge';
import './Navigation.css';

const STEPS = [
  { num: 1, label: 'Select Job',          path: '/' },
  { num: 2, label: 'Review Rubric',        path: '/rubric' },
  { num: 3, label: 'Review Candidates',    path: '/candidates' },
  { num: 4, label: 'Bias Report',          path: '/bias' },
];

export default function Navigation() {
  const { currentStep, selectedJob, rubricApproved, shortlistConfirmed } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  function handleStepClick(step) {
    if (step.num > currentStep) return; // can't jump ahead
    if (!selectedJob) return;

    if (step.num === 1) navigate('/');
    else if (step.num === 2) navigate(`/rubric/${selectedJob.id}`);
    else if (step.num === 3 && rubricApproved) navigate(`/candidates/${selectedJob.id}`);
    else if (step.num === 4 && shortlistConfirmed) navigate(`/bias/${selectedJob.id}`);
  }

  function getStepState(step) {
    if (step.num < currentStep) return 'completed';
    if (step.num === currentStep) return 'active';
    return 'pending';
  }

  return (
    <header className="nav-header">
      <div className="nav-inner">
        {/* Brand */}
        <div className="nav-brand" onClick={() => navigate('/')} role="button" tabIndex={0}
             onKeyDown={e => e.key === 'Enter' && navigate('/')}>
          <div className="nav-logo">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="0" y="0" width="9" height="9" fill="#F25022"/>
              <rect x="11" y="0" width="9" height="9" fill="#7FBA00"/>
              <rect x="0" y="11" width="9" height="9" fill="#00A4EF"/>
              <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
            </svg>
          </div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">AI Recruiter Assistant</span>
            <span className="nav-brand-tag">Microsoft Talent Acquisition</span>
          </div>
        </div>

        {/* Stepper */}
        <nav className="nav-stepper" aria-label="Workflow steps">
          {STEPS.map((step, idx) => {
            const state = getStepState(step);
            const clickable = step.num <= currentStep && selectedJob;
            return (
              <React.Fragment key={step.num}>
                {idx > 0 && (
                  <div className={`step-connector ${state === 'completed' || (state === 'active' && idx > 0 && getStepState(STEPS[idx-1]) !== 'pending') ? 'active' : ''}`} />
                )}
                <button
                  className={`step-item step-${state} ${clickable ? 'step-clickable' : ''}`}
                  onClick={() => handleStepClick(step)}
                  disabled={!clickable}
                  aria-current={state === 'active' ? 'step' : undefined}
                  aria-label={`Step ${step.num}: ${step.label} — ${state}`}
                >
                  <div className="step-circle">
                    {state === 'completed' ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2 6l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <span>{step.num}</span>
                    )}
                  </div>
                  <span className="step-label">{step.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Job context pill + AI mode badge */}
        <div className="nav-context">
          {selectedJob && (
            <div className="nav-job-pill">
              <span className="nav-job-icon">📋</span>
              <span className="nav-job-title">{selectedJob.title}</span>
            </div>
          )}
          <ConfigStatusBadge />
        </div>
      </div>
    </header>
  );
}
