import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { getJobs } from '../services/api';
import LoadingOverlay from '../components/LoadingOverlay/LoadingOverlay';
import NewPositionModal from '../components/NewPositionModal/NewPositionModal';
import './JobSelectionPage.css';

const DEPT_ICONS = {
  'Azure Platform': '☁️',
  'Microsoft 365': '📊',
  'AI Research': '🤖',
};

export default function JobSelectionPage() {
  const { setSelectedJob, setLoading, setLoadingMessage, loading, resetWorkflow } = useAppContext();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [fetchError, setFetchError] = useState('');
  const [selectingId, setSelectingId] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);

  function loadJobs() {
    getJobs()
      .then(data => setJobs(data.jobs || []))
      .catch(() => setFetchError('Failed to load job listings. Make sure the backend is running.'));
  }

  // Reset workflow when landing on home
  useEffect(() => { resetWorkflow(); }, []); // eslint-disable-line

  useEffect(() => {
    loadJobs();
  }, []); // eslint-disable-line

  async function handleSelectJob(job) {
    setSelectingId(job.id);
    setLoading(true);
    setLoadingMessage('AI is analysing job requirements...');

    // Simulate AI analysis delay
    await new Promise(r => setTimeout(r, 1800));

    setSelectedJob(job);
    setLoading(false);
    navigate(`/rubric/${job.id}`);
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  return (
    <div className="job-page">
      <LoadingOverlay
        visible={loading}
        message="Analysing job requirements..."
        subMessages={[
          'Reading job description...',
          'Extracting required skills...',
          'Identifying seniority signals...',
          'Preparing rubric builder...'
        ]}
      />

      {/* Page Header */}
      <div className="job-page-header">
        <div className="job-page-header-inner">
          <div>
            <h1 className="job-page-title">Open Requisitions</h1>
            <p className="job-page-subtitle">
              Select a job to begin AI-assisted candidate screening. All decisions remain with the recruiter.
            </p>
          </div>
          <div className="job-page-stats">
            <div className="stat-pill">
              <span className="stat-num">{jobs.length}</span>
              <span className="stat-lbl">Active Reqs</span>
            </div>
            <div className="stat-pill">
              <span className="stat-num">{jobs.reduce((s, j) => s + (j.applicantCount || 0), 0).toLocaleString()}</span>
              <span className="stat-lbl">Total Applicants</span>
            </div>
            <button
              className="btn btn-primary btn-add-position"
              onClick={() => setShowNewModal(true)}
            >
              + New Position
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="job-page-body">
        {fetchError && (
          <div className="error-banner">
            <span className="error-icon">⚠</span> {fetchError}
          </div>
        )}

        {!fetchError && jobs.length === 0 && (
          <div className="loading-skeleton">
            {[1,2,3].map(i => <div key={i} className="skeleton-card" />)}
          </div>
        )}

        <div className="job-grid">
          {jobs.map(job => (
            <div key={job.id} className={`job-card card ${selectingId === job.id ? 'selecting' : ''}`}>
              <div className="job-card-body">
                {/* Header */}
                <div className="jc-header">
                  <div className="jc-dept-icon">
                    {DEPT_ICONS[job.department] || '💼'}
                  </div>
                  <div className="jc-header-info">
                    <span className="jc-department">{job.department}</span>
                    <h2 className="jc-title">{job.title}</h2>
                  </div>
                  <span className={`jc-status-badge ${job.status}`}>{job.status}</span>
                </div>

                {/* Meta row */}
                <div className="jc-meta-row">
                  <span className="jc-meta-item">📍 {job.location}</span>
                  <span className="jc-meta-item">🏷 {job.seniority}</span>
                  <span className="jc-meta-item">🔐 {job.workAuth}</span>
                </div>

                {/* Stats */}
                <div className="jc-stats">
                  <div className="jc-stat">
                    <span className="jc-stat-num">{job.applicantCount}</span>
                    <span className="jc-stat-lbl">Applicants</span>
                  </div>
                  <div className="jc-stat-divider" />
                  <div className="jc-stat">
                    <span className="jc-stat-num">{formatDate(job.postedDate)}</span>
                    <span className="jc-stat-lbl">Posted</span>
                  </div>
                  <div className="jc-stat-divider" />
                  <div className="jc-stat">
                    <span className="jc-stat-num">{formatDate(job.closingDate)}</span>
                    <span className="jc-stat-lbl">Closes</span>
                  </div>
                </div>

                {/* AI info callout */}
                <div className="jc-ai-callout">
                  <span className="ai-tag-sm">AI</span>
                  <span>Will extract skills, propose scoring rubric, and score all {job.applicantCount} candidates</span>
                </div>
              </div>

              {/* Action */}
              <div className="job-card-footer">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => handleSelectJob(job)}
                  disabled={!!selectingId}
                >
                  {selectingId === job.id ? (
                    <><span className="btn-spinner" />Analysing…</>
                  ) : (
                    <>Review Applications →</>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recruiter Gains Summary */}
        <div className="gains-section">
          <div className="gains-header">
            <span className="gains-header-icon">📈</span>
            <div>
              <h2 className="gains-title">Recruiter Impact Summary</h2>
              <p className="gains-subtitle">What AI-assisted screening delivers compared to traditional manual review</p>
            </div>
          </div>

          <div className="gains-grid">
            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">⏱</span>
                <div className="gain-content">
                  <span className="gain-label">Time to Screen 500 Applicants</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>~40 hrs manual review</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>Under 2 minutes</span>
                  </div>
                </div>
                <span className="gain-delta">99% faster</span>
              </div>
            </div>

            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">👁</span>
                <div className="gain-content">
                  <span className="gain-label">Candidates Actually Reviewed</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>Top 20–30 only (time-limited)</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>All {jobs.reduce((s, j) => s + (j.applicantCount || 0), 0).toLocaleString()} scored</span>
                  </div>
                </div>
                <span className="gain-delta">100% coverage</span>
              </div>
            </div>

            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">🎯</span>
                <div className="gain-content">
                  <span className="gain-label">Scoring Consistency</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>Subjective, reviewer-dependent</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>Rubric-locked, reproducible</span>
                  </div>
                </div>
                <span className="gain-delta">Standardised</span>
              </div>
            </div>

            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">📅</span>
                <div className="gain-content">
                  <span className="gain-label">Time to Shortlist</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>1–2 weeks per req</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>Same session</span>
                  </div>
                </div>
                <span className="gain-delta">~10× faster</span>
              </div>
            </div>

            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">⚖</span>
                <div className="gain-content">
                  <span className="gain-label">Bias Monitoring</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>No visibility into patterns</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>Real-time demographic audit</span>
                  </div>
                </div>
                <span className="gain-delta">Built-in</span>
              </div>
            </div>

            <div className="gain-card gain-card--before-after">
              <div className="gain-metric">
                <span className="gain-icon">📋</span>
                <div className="gain-content">
                  <span className="gain-label">Decision Auditability</span>
                  <div className="gain-comparison">
                    <span className="gain-before"><span className="gain-tag before">Before</span>Undocumented or ad-hoc notes</span>
                    <span className="gain-arrow">→</span>
                    <span className="gain-after"><span className="gain-tag after">AI</span>Every decision logged with reason</span>
                  </div>
                </div>
                <span className="gain-delta">Full audit trail</span>
              </div>
            </div>
          </div>

          <div className="gains-note">
            <span>💡</span>
            <span>Recruiter remains the sole decision-maker at every step. AI surfaces evidence — humans make the call.</span>
          </div>
        </div>

        {/* Compliance footer */}
        <div className="compliance-footer">
          <span className="compliance-icon">🛡</span>
          <p>
            <strong>Human-in-the-Loop Compliance:</strong> AI rankings and explanations are advisory only.
            Recruiters maintain full decision authority. All decisions are logged for audit purposes.
            The AI does not reject candidates automatically.
          </p>
        </div>
      </div>

      {/* Add New Position Modal */}
      {showNewModal && (
        <NewPositionModal
          onClose={() => setShowNewModal(false)}
          onCreated={(newJob) => {
            setShowNewModal(false);
            loadJobs();
          }}
        />
      )}
    </div>
  );
}
