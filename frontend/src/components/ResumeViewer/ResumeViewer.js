import React from 'react';
import './ResumeViewer.css';

const RUBRIC_LABELS = {
  coreSkills: 'Core Skills',
  experienceDepth: 'Experience Depth',
  growthSignals: 'Growth Signals',
  cultureContribution: 'Culture Contribution'
};

function ScoreBar({ label, score, weight }) {
  const color = score >= 85 ? 'var(--color-tier-top)' :
                score >= 60 ? '#FFB900' : 'var(--color-text-tertiary)';
  return (
    <div className="score-bar-row">
      <div className="score-bar-header">
        <span className="score-bar-label">{label}</span>
        <div className="score-bar-meta">
          <span className="score-bar-weight">Weight {weight}%</span>
          <span className="score-bar-value" style={{ color }}>{score}</span>
        </div>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function ResumeViewer({ candidate, rubric, onDecision, onClose }) {
  if (!candidate) return null;

  const { name, totalScore, tier, skills, education, certifications,
          explanation, resumeData, workAuthorized, categoryScores, decision, decisionReason } = candidate;

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  const tierLabel = { top: 'Top Tier', review: 'Review Zone', longtail: 'Long-Tail' };
  const tierColor = { top: 'var(--color-tier-top)', review: '#835B00', longtail: 'var(--color-text-tertiary)' };

  const scoreColor = totalScore >= 85 ? 'var(--color-tier-top)' :
                     totalScore >= 60 ? '#FFB900' : 'var(--color-text-tertiary)';

  return (
    <aside className="resume-viewer animate-slideInRight" aria-label={`Candidate detail: ${name}`}>
      {/* Header */}
      <div className="rv-header">
        <div className="rv-header-main">
          <div className="rv-avatar">{initials}</div>
          <div className="rv-header-info">
            <h2 className="rv-name">{name}</h2>
            <p className="rv-experience">{candidate.experience}</p>
            <p className="rv-location">📍 {candidate.location}</p>
          </div>
        </div>
        <button className="rv-close" onClick={onClose} aria-label="Close detail panel">✕</button>
      </div>

      {/* Score overview */}
      <div className="rv-score-overview">
        <div className="rv-total-score">
          <span className="rv-score-num" style={{ color: scoreColor }}>{totalScore}</span>
          <span className="rv-score-denom">/100</span>
          <div>
            <span className={`badge badge-${tier}`} style={{ marginLeft: 8 }}>
              {tierLabel[tier]}
            </span>
          </div>
        </div>
        <div className="rv-work-auth">
          <span className={`auth-badge ${workAuthorized ? 'auth-ok' : 'auth-fail'}`}>
            {workAuthorized ? '✓ Work Authorized' : '⚠ Authorization Required'}
          </span>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="rv-body">

        {/* AI Score breakdown */}
        <section className="rv-section">
          <h3 className="rv-section-title">AI Score Breakdown</h3>
          <div className="score-bars">
            {Object.entries(categoryScores || {}).map(([key, val]) => {
              const rb = rubric?.categories?.find(c => c.id === key);
              return <ScoreBar key={key} label={RUBRIC_LABELS[key] || key}
                               score={val} weight={rb?.weight || '—'} />;
            })}
          </div>
        </section>

        {/* AI Explanation */}
        <section className="rv-section">
          <h3 className="rv-section-title">
            <span className="ai-tag">AI</span> Candidate Assessment
          </h3>
          <div className="rv-explanation">
            <p>{explanation}</p>
          </div>
        </section>

        {/* Summary */}
        {resumeData?.summary && (
          <section className="rv-section">
            <h3 className="rv-section-title">Professional Summary</h3>
            <p className="rv-text">{resumeData.summary}</p>
          </section>
        )}

        {/* Experience */}
        {resumeData?.experience?.length > 0 && (
          <section className="rv-section">
            <h3 className="rv-section-title">Work Experience</h3>
            <div className="rv-timeline">
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <strong className="timeline-company">{exp.company}</strong>
                      <span className="timeline-period">{exp.period}</span>
                    </div>
                    <p className="timeline-title">{exp.title}</p>
                    <ul className="timeline-highlights">
                      {exp.highlights.map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {resumeData?.education?.length > 0 && (
          <section className="rv-section">
            <h3 className="rv-section-title">Education</h3>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="rv-edu-item">
                <strong>{edu.degree}</strong>
                <span className="rv-edu-school">{edu.school}</span>
                {edu.year && <span className="rv-edu-year">{edu.year}</span>}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        <section className="rv-section">
          <h3 className="rv-section-title">Skills & Certifications</h3>
          <div className="rv-skills-grid">
            {skills.map(s => <span key={s} className="rv-skill">{s}</span>)}
          </div>
          {certifications?.length > 0 && (
            <div className="rv-certs">
              {certifications.map(c => (
                <span key={c} className="rv-cert"><span className="cert-icon">🎓</span>{c}</span>
              ))}
            </div>
          )}
        </section>

        {/* Current decision status */}
        {decision && (
          <section className="rv-section">
            <h3 className="rv-section-title">Current Decision</h3>
            <div className={`rv-decision-status ds-${decision}`}>
              <span className={`badge badge-${decision}`}>
                {decision === 'accepted' ? '✓ Accepted' : decision === 'hold' ? '⏸ On Hold' : '✕ Rejected'}
              </span>
              <span className="ds-reason">{decisionReason}</span>
            </div>
          </section>
        )}
      </div>

      {/* Sticky action footer */}
      <div className="rv-footer">
        <button className="btn btn-success btn-lg" onClick={() => onDecision('accepted')}>
          ✓ Accept
        </button>
        <button className="btn btn-warning btn-lg" onClick={() => onDecision('hold')}>
          ⏸ Hold
        </button>
        <button className="btn btn-danger btn-lg" onClick={() => onDecision('rejected')}>
          ✕ Reject
        </button>
      </div>
    </aside>
  );
}
