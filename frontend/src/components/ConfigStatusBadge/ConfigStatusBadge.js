import React, { useEffect, useState, useRef } from 'react';
import { getConfigStatus } from '../../services/api';
import './ConfigStatusBadge.css';

const POLL_INTERVAL_MS = 30000;

export default function ConfigStatusBadge() {
  const [status, setStatus]     = useState(null);
  const [showTip, setShowTip]   = useState(false);
  const pollRef = useRef(null);

  function fetchStatus() {
    getConfigStatus()
      .then(data => setStatus(data))
      .catch(() => setStatus(null));
  }

  useEffect(() => {
    fetchStatus();
    pollRef.current = setInterval(fetchStatus, POLL_INTERVAL_MS);
    return () => clearInterval(pollRef.current);
  }, []);

  if (!status) return null;

  const isAzure = status.isConfigured;
  const d = status.details || {};

  return (
    <div className="csb-wrap" onMouseEnter={() => setShowTip(true)} onMouseLeave={() => setShowTip(false)}>
      <div className={`csb-badge ${isAzure ? 'csb-azure' : 'csb-mock'}`} role="status"
           aria-label={`AI mode: ${isAzure ? 'Azure OpenAI Active' : 'Mock Responses Active'}`}>
        <span className="csb-dot" />
        <span className="csb-label">{isAzure ? 'Azure OpenAI' : 'Mock Responses'}</span>
      </div>

      {showTip && (
        <div className="csb-tooltip" role="tooltip">
          <div className="csb-tip-title">{isAzure ? '✓ Azure OpenAI Active' : '⚠ Mock Mode Active'}</div>
          <ul className="csb-tip-list">
            <li>
              <span className="csb-tip-key">Endpoint</span>
              <span className={`csb-tip-val ${d.endpoint?.includes('missing') ? 'tip-missing' : 'tip-ok'}`}>
                {d.endpoint || '—'}
              </span>
            </li>
            <li>
              <span className="csb-tip-key">API Key</span>
              <span className={`csb-tip-val ${d.apiKey?.includes('missing') ? 'tip-missing' : 'tip-ok'}`}>
                {d.apiKey || '—'}
              </span>
            </li>
            <li>
              <span className="csb-tip-key">Deployment</span>
              <span className={`csb-tip-val ${d.deployment === 'missing' ? 'tip-missing' : 'tip-ok'}`}>
                {d.deployment || '—'}
              </span>
            </li>
            <li>
              <span className="csb-tip-key">API Version</span>
              <span className="csb-tip-val tip-ok">{d.apiVersion || '—'}</span>
            </li>
            <li>
              <span className="csb-tip-key">SDK Init</span>
              <span className={`csb-tip-val ${d.sdkInitialized ? 'tip-ok' : 'tip-missing'}`}>
                {d.sdkInitialized ? 'Yes' : 'No'}
              </span>
            </li>
            <li>
              <span className="csb-tip-key">Context</span>
              <span className="csb-tip-val tip-ok">Server-side Node.js</span>
            </li>
          </ul>
          {!isAzure && status.missingFields?.length > 0 && (
            <div className="csb-tip-missing-note">
              Missing: {status.missingFields.join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
