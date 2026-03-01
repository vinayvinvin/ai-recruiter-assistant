import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { generateRubric, approveRubric } from '../services/api';
import LoadingOverlay from '../components/LoadingOverlay/LoadingOverlay';
import './RubricBuilderPage.css';

export default function RubricBuilderPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { selectedJob, setRubric, setRubricApproved, rubricApproved,
          setLoading, setLoadingMessage, loading } = useAppContext();

  const [rubricData, setRubricData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [approving, setApproving] = useState(false);
  const [approved, setApproved] = useState(false);
  const [fetchError, setFetchError] = useState('');

  // Load rubric on mount
  useEffect(() => {
    setLoading(true);
    setLoadingMessage('AI is generating scoring rubric...');

    generateRubric(jobId)
      .then(data => {
        setRubricData(data.rubric);
        setCategories(data.rubric.categories.map(c => ({ ...c, weight: Number(c.weight) })));
        setLoading(false);
      })
      .catch(err => {
        setFetchError('Failed to generate rubric. Is the backend running?');
        setLoading(false);
      });
  }, [jobId]); // eslint-disable-line

  const totalWeight = categories.reduce((s, c) => s + Number(c.weight), 0);
  const isValid = totalWeight === 100 && categories.every(c => Number(c.weight) > 0);

  function handleWeightChange(id, value) {
    const num = Math.max(0, Math.min(100, parseInt(value, 10) || 0));
    setCategories(prev => prev.map(c => c.id === id ? { ...c, weight: num } : c));
    setError('');
  }

  async function handleApprove() {
    if (!isValid) {
      setError(`Weights must sum to 100%. Current total: ${totalWeight}%`);
      return;
    }
    setApproving(true);

    try {
      const res = await approveRubric(jobId, categories);
      setRubric(res.rubric);
      setRubricApproved(true);
      setApproved(true);

      // Show success state briefly then navigate
      await new Promise(r => setTimeout(r, 1400));
      navigate(`/candidates/${jobId}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to approve rubric. Please try again.');
      setApproving(false);
    }
  }

  const weightColor = totalWeight === 100 ? 'var(--color-success)' :
                      totalWeight > 100  ? 'var(--color-error)' : 'var(--color-warning)';

  if (fetchError) {
    return (
      <div className="rubric-page">
        <div className="page-error">
          <p>⚠ {fetchError}</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>← Back to Jobs</button>
        </div>
      </div>
    );
  }

  return (
    <div className="rubric-page">
      <LoadingOverlay
        visible={loading}
        message="AI is building scoring rubric..."
        subMessages={[
          'Analysing job description...',
          'Extracting required skills...',
          'Identifying seniority signals...',
          'Calculating rubric weights...',
          'Ready!'
        ]}
      />

      {/* Page Header */}
      <div className="rubric-page-header">
        <div className="rubric-header-inner">
          <div>
            <div className="rubric-breadcrumb">
              <button className="breadcrumb-link" onClick={() => navigate('/')}>← Jobs</button>
              <span className="breadcrumb-sep">/</span>
              <span>Rubric Builder</span>
            </div>
            <h1 className="rubric-page-title">
              {selectedJob?.title || 'Job'} — Scoring Rubric
            </h1>
            <p className="rubric-page-subtitle">
              Review the AI-suggested scoring rubric below. Adjust weights as needed, then approve to begin candidate screening.
            </p>
          </div>
          <div className="rubric-status-pill">
            {approved ? (
              <span className="status-approved">✓ Rubric Approved</span>
            ) : (
              <span className="status-pending">⏳ Pending Approval</span>
            )}
          </div>
        </div>
      </div>

      {/* Compliance gate notice */}
      <div className="compliance-gate-notice">
        <div className="cgn-inner">
          <span className="cgn-icon">🔒</span>
          <div>
            <strong>Mandatory Compliance Gate</strong>
            <p>Candidate screening is blocked until you review and approve the rubric. Your approval is logged for audit purposes.</p>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="rubric-body">
        <div className="rubric-grid">

          {/* LEFT — Job Context */}
          <div className="rubric-left">
            {/* AI Analysis Summary */}
            {rubricData?.aiSummary && (
              <div className="card rubric-ai-summary">
                <div className="ras-header">
                  <span className="ai-tag">AI</span>
                  <h3>Analysis Summary</h3>
                </div>
                <p className="ras-text">{rubricData.aiSummary}</p>
              </div>
            )}

            {/* Extracted Skills */}
            {selectedJob?.extractedSkills && (
              <div className="card rubric-extracted-card">
                <h3 className="ecs-title">Extracted Required Skills</h3>
                <div className="extracted-skills">
                  {selectedJob.extractedSkills.map(s => (
                    <span key={s} className="extracted-skill">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Seniority Signals */}
            {selectedJob?.senioritySignals && (
              <div className="card rubric-extracted-card">
                <h3 className="ecs-title">Seniority Signals</h3>
                <ul className="signal-list">
                  {selectedJob.senioritySignals.map(s => (
                    <li key={s}><span className="signal-dot">●</span> {s}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Role Priorities */}
            {selectedJob?.rolePriorities && (
              <div className="card rubric-extracted-card">
                <h3 className="ecs-title">Role Priorities</h3>
                <ul className="signal-list">
                  {selectedJob.rolePriorities.map(p => (
                    <li key={p}><span className="signal-dot priority">★</span> {p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* RIGHT — Rubric Editor */}
          <div className="rubric-right">
            <div className="card rubric-editor">
              <div className="re-header">
                <h2 className="re-title">AI-Suggested Scoring Rubric</h2>
                <div className={`re-total ${totalWeight === 100 ? 'valid' : 'invalid'}`}>
                  <span>Total: </span>
                  <strong style={{ color: weightColor }}>{totalWeight}%</strong>
                  {totalWeight === 100
                    ? <span className="total-ok">✓</span>
                    : <span className="total-warn">Must equal 100%</span>}
                </div>
              </div>

              {/* Category sliders */}
              {categories.map((cat, idx) => (
                <div key={cat.id} className={`rubric-category ${approved ? 'locked' : ''}`}
                     style={{ animationDelay: `${idx * 0.08}s` }}>
                  <div className="rc-header">
                    <div className="rc-info">
                      <h3 className="rc-name">{cat.name}</h3>
                      <p className="rc-desc">{cat.description}</p>
                    </div>
                    <div className="rc-weight-control">
                      <input
                        type="number"
                        className="weight-input"
                        min="1" max="99"
                        value={cat.weight}
                        onChange={e => handleWeightChange(cat.id, e.target.value)}
                        disabled={approved}
                        aria-label={`${cat.name} weight percentage`}
                      />
                      <span className="weight-pct">%</span>
                    </div>
                  </div>

                  <div className="rc-slider-row">
                    <input
                      type="range"
                      className="weight-slider"
                      min="1" max="99"
                      value={cat.weight}
                      onChange={e => handleWeightChange(cat.id, e.target.value)}
                      disabled={approved}
                      aria-label={`${cat.name} weight slider`}
                      style={{ '--pct': `${cat.weight}%` }}
                    />
                    <div className="weight-bar-bg">
                      <div className="weight-bar-fill" style={{ width: `${cat.weight}%` }} />
                    </div>
                  </div>
                </div>
              ))}

              {/* Error / validation messages */}
              {error && (
                <div className="rubric-error animate-fadeIn">
                  <span>⚠</span> {error}
                </div>
              )}
              {totalWeight !== 100 && !error && categories.length > 0 && (
                <div className="rubric-hint">
                  Adjust weights so they sum to exactly 100%. Currently: {totalWeight}%
                  {totalWeight < 100 && ` (need ${100 - totalWeight}% more)`}
                  {totalWeight > 100 && ` (${totalWeight - 100}% too much)`}
                </div>
              )}

              {/* Approve button */}
              {!approved ? (
                <button
                  className={`btn btn-primary btn-lg approve-btn ${!isValid ? 'disabled-look' : ''}`}
                  onClick={handleApprove}
                  disabled={approving || !isValid}
                >
                  {approving ? (
                    <><span className="btn-spinner" /> Approving Rubric…</>
                  ) : (
                    <>🔒 Approve Rubric & Begin Screening</>
                  )}
                </button>
              ) : (
                <div className="approval-success animate-scaleIn">
                  <span className="approval-check">✓</span>
                  <div>
                    <strong>Rubric Approved!</strong>
                    <p>Candidate screening begins now. Redirecting to dashboard…</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
