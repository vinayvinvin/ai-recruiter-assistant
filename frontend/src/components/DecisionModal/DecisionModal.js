import React, { useState } from 'react';
import './DecisionModal.css';

const REASON_CODES = {
  accepted: [
    'Strong Technical Match',
    'Exceptional Experience',
    'Culture Fit',
    'Diverse Background',
    'Meets All Requirements'
  ],
  hold: [
    'Pending Additional Review',
    'Awaiting References',
    'Salary Alignment Needed',
    'Timeline Mismatch',
    'Second Opinion Needed'
  ],
  rejected: [
    'Missing Core Skills',
    'Insufficient Experience',
    'Eligibility Issue',
    'Overqualified for Role',
    'Better-Fit Candidate Selected'
  ]
};

const DECISION_META = {
  accepted: { label: 'Accept',  className: 'decision-accepted', icon: '✓' },
  hold:     { label: 'Hold',    className: 'decision-hold',     icon: '⏸' },
  rejected: { label: 'Reject',  className: 'decision-rejected', icon: '✕' }
};

export default function DecisionModal({ candidate, onConfirm, onClose }) {
  const [selectedDecision, setSelectedDecision] = useState(candidate?.decision || null);
  const [selectedReason, setSelectedReason] = useState(candidate?.decisionReason || '');
  const [error, setError] = useState('');

  function handleConfirm() {
    if (!selectedDecision) { setError('Please select a decision.'); return; }
    if (!selectedReason)   { setError('Please select a reason code.'); return; }
    onConfirm(selectedDecision, selectedReason);
  }

  function handleDecisionClick(d) {
    setSelectedDecision(d);
    setSelectedReason('');
    setError('');
  }

  if (!candidate) return null;

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel animate-scaleIn" role="dialog" aria-modal="true"
           aria-labelledby="modal-title">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-info">
            <div className="modal-avatar">{candidate.name.split(' ').map(n => n[0]).join('')}</div>
            <div>
              <h3 id="modal-title" className="modal-candidate-name">{candidate.name}</h3>
              <p className="modal-candidate-meta">{candidate.experience}</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        {/* Score reminder */}
        <div className="modal-score-bar">
          <span className="modal-score-label">AI Score</span>
          <span className="modal-score-value">{candidate.totalScore}%</span>
          <div className={`modal-tier-badge badge badge-${candidate.tier}`}>
            {candidate.tier === 'top' ? 'Top Tier' : candidate.tier === 'review' ? 'Review Zone' : 'Long-Tail'}
          </div>
        </div>

        {/* Compliance notice */}
        {selectedDecision === 'rejected' && (
          <div className="modal-compliance-notice animate-fadeIn">
            <span className="notice-icon">ⓘ</span>
            <span>Rejections are recorded with your reason code for audit and compliance purposes. The AI has not made this decision — this is your human judgement.</span>
          </div>
        )}

        {/* Decision buttons */}
        <div className="modal-section">
          <p className="modal-section-label">Your Decision</p>
          <div className="decision-buttons">
            {Object.entries(DECISION_META).map(([key, meta]) => (
              <button
                key={key}
                className={`decision-btn decision-btn-${key} ${selectedDecision === key ? 'selected' : ''}`}
                onClick={() => handleDecisionClick(key)}
              >
                <span className="decision-icon">{meta.icon}</span>
                <span>{meta.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reason codes */}
        {selectedDecision && (
          <div className="modal-section animate-fadeIn">
            <p className="modal-section-label">Reason Code <span className="required">*</span></p>
            <div className="reason-grid">
              {REASON_CODES[selectedDecision].map(reason => (
                <button
                  key={reason}
                  className={`reason-chip ${selectedReason === reason ? 'selected' : ''}`}
                  onClick={() => { setSelectedReason(reason); setError(''); }}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && <p className="modal-error">{error}</p>}

        {/* Actions */}
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button
            className={`btn ${
              selectedDecision === 'accepted' ? 'btn-success' :
              selectedDecision === 'rejected' ? 'btn-danger' :
              selectedDecision === 'hold'     ? 'btn-warning' : 'btn-primary'
            }`}
            onClick={handleConfirm}
            disabled={!selectedDecision || !selectedReason}
          >
            Confirm Decision
          </button>
        </div>
      </div>
    </div>
  );
}
