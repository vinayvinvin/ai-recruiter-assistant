import React, { useEffect, useState } from 'react';
import './LoadingOverlay.css';

// eslint-disable-next-line no-unused-vars
const SPINNER_MESSAGES = [
  'Connecting to AI service...',
  'Processing...',
  'Almost ready...',
];

export default function LoadingOverlay({ visible, message, subMessages }) {
  const [displayedMsg, setDisplayedMsg] = useState(message || 'Processing...');
  const [subIdx, setSubIdx] = useState(0);

  useEffect(() => {
    if (message) setDisplayedMsg(message);
  }, [message]);

  useEffect(() => {
    if (!visible || !subMessages || subMessages.length < 2) return;
    setSubIdx(0);
    const interval = setInterval(() => {
      setSubIdx(prev => {
        const next = prev + 1;
        if (next < subMessages.length) return next;
        clearInterval(interval);
        return prev;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [visible, subMessages]);

  if (!visible) return null;

  const sub = subMessages?.[subIdx];

  return (
    <div className="loading-backdrop" role="status" aria-live="polite">
      <div className="loading-card animate-scaleIn">
        <div className="loading-spinner" aria-hidden="true">
          <div className="spinner-ring" />
          <div className="loading-logo">
            <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
              <rect x="0" y="0" width="9" height="9" fill="#F25022" opacity="0.9"/>
              <rect x="11" y="0" width="9" height="9" fill="#7FBA00" opacity="0.9"/>
              <rect x="0" y="11" width="9" height="9" fill="#00A4EF" opacity="0.9"/>
              <rect x="11" y="11" width="9" height="9" fill="#FFB900" opacity="0.9"/>
            </svg>
          </div>
        </div>

        <div className="loading-text">
          <p className="loading-main">{displayedMsg}</p>
          {sub && (
            <p key={subIdx} className="loading-sub animate-fadeIn">{sub}</p>
          )}
        </div>

        {subMessages && subMessages.length > 1 && (
          <div className="loading-progress">
            {subMessages.map((_, i) => (
              <div
                key={i}
                className={`progress-dot ${i <= subIdx ? 'active' : ''}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
