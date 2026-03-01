import React from 'react';
import './CandidateCard.css';

function ScoreRing({ score, size = 52 }) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const pct = (score / 100) * circ;
  const color = score >= 85 ? 'var(--color-tier-top)' : score >= 60 ? '#FFB900' : 'var(--color-text-tertiary)';

  return (
    <svg width={size} height={size} aria-hidden="true">
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke="var(--color-border)" strokeWidth="5" />
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth="5"
        strokeDasharray={`${pct} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition: 'stroke-dasharray 0.6s ease' }}
      />
      <text x={size/2} y={size/2 + 5} textAnchor="middle"
        fill={color} fontSize="12" fontWeight="700" fontFamily="var(--font-family)">
        {score}
      </text>
    </svg>
  );
}

export default function CandidateCard({ candidate, selected, onClick }) {
  const { name, totalScore, tier, skills, experience, explanation, decision, workAuthorized } = candidate; // eslint-disable-line

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

  const tierLabel = { top: 'Top Tier', review: 'Review Zone', longtail: 'Long-Tail' };

  return (
    <div
      className={`cand-card card ${selected ? 'selected' : ''} ${decision ? `decided-${decision}` : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      aria-pressed={selected}
      aria-label={`${name}, score ${totalScore}%${decision ? `, ${decision}` : ''}`}
    >
      {/* Decision indicator stripe */}
      {decision && <div className={`decision-stripe stripe-${decision}`} />}

      <div className="cand-card-body">
        {/* Avatar + info */}
        <div className="cand-top">
          <div className="cand-avatar">{initials}</div>
          <div className="cand-info">
            <div className="cand-name-row">
              <h3 className="cand-name">{name}</h3>
              {!workAuthorized && (
                <span className="eligibility-flag" title="Work authorization issue">⚠</span>
              )}
            </div>
            <p className="cand-experience">{experience}</p>
          </div>
          <ScoreRing score={totalScore} />
        </div>

        {/* Tier + decision badges */}
        <div className="cand-badges">
          <span className={`badge badge-${tier}`}>{tierLabel[tier]}</span>
          {decision && (
            <span className={`badge badge-${decision}`}>
              {decision === 'accepted' ? '✓ Accepted' : decision === 'hold' ? '⏸ Hold' : '✕ Rejected'}
            </span>
          )}
        </div>

        {/* AI explanation preview */}
        <p className="cand-explanation">{explanation?.substring(0, 95)}…</p>

        {/* Skills */}
        <div className="cand-skills">
          {skills.slice(0, 4).map(s => (
            <span key={s} className="skill-tag">{s}</span>
          ))}
          {skills.length > 4 && <span className="skill-more">+{skills.length - 4}</span>}
        </div>
      </div>

      {/* Selected indicator */}
      {selected && <div className="selected-indicator" aria-hidden="true" />}
    </div>
  );
}
