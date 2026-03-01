import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { getBiasData } from '../services/api';
import BiasChart from '../components/BiasChart/BiasChart';
import LoadingOverlay from '../components/LoadingOverlay/LoadingOverlay';
import './BiasMonitorPage.css';

export default function BiasMonitorPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { selectedJob, decisions, setBiasData, biasData, resetWorkflow } = useAppContext();

  const [loading, setLoading]   = useState(true);
  const [localBias, setLocalBias] = useState(null);
  const [error, setError]       = useState('');

  useEffect(() => {
    setLoading(true);
    getBiasData(jobId)
      .then(data => {
        setLocalBias(data);
        setBiasData(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load bias data. Please ensure the backend is running.');
        setLoading(false);
      });
  }, [jobId]); // eslint-disable-line

  const data = localBias || biasData;

  const acceptedCount = Object.values(decisions).filter(d => d.decision === 'accepted').length;
  const holdCount     = Object.values(decisions).filter(d => d.decision === 'hold').length;
  const rejectedCount = Object.values(decisions).filter(d => d.decision === 'rejected').length;

  function handleNewScreening() {
    resetWorkflow();
    navigate('/');
  }

  return (
    <div className="bias-page">
      <LoadingOverlay
        visible={loading}
        message="Running demographic parity analysis…"
        subMessages={[
          'Comparing shortlist demographics to applicant pool…',
          'Calculating gender distribution variance…',
          'Calculating ethnic distribution variance…',
          'Generating advisory flags…',
          'Preparing report…'
        ]}
      />

      {/* Header */}
      <div className="bias-header">
        <div className="bh-inner">
          <div>
            <div className="bh-breadcrumb">
              <button className="breadcrumb-link" onClick={() => navigate('/')}>Jobs</button>
              <span className="bh-sep">/</span>
              <button className="breadcrumb-link" onClick={() => navigate(`/candidates/${jobId}`)}>Candidates</button>
              <span className="bh-sep">/</span>
              <span>Bias Report</span>
            </div>
            <h1 className="bh-title">Demographic Parity Report</h1>
            <p className="bh-subtitle">{selectedJob?.title} · Shortlist Review</p>
          </div>
          <div className="bh-stats">
            <div className="bh-stat bh-accepted">
              <span className="bhs-num">{acceptedCount}</span>
              <span className="bhs-lbl">Accepted</span>
            </div>
            <div className="bh-stat bh-hold">
              <span className="bhs-num">{holdCount}</span>
              <span className="bhs-lbl">On Hold</span>
            </div>
            <div className="bh-stat bh-rejected">
              <span className="bhs-num">{rejectedCount}</span>
              <span className="bhs-lbl">Passed Over</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bias-disclaimer">
        <span className="bd-icon">⚠</span>
        <div>
          <strong>Advisory Only — Recruiter Retains Full Decision Authority</strong>
          <p>
            This analysis surfaces potential demographic patterns for your awareness. It does not constitute legal advice,
            nor does it imply that any individual decision was unlawful or inappropriate. Final hiring authority rests with you.
            Demographic data is derived from voluntary self-identification disclosures in applications.
          </p>
        </div>
      </div>

      {error && (
        <div className="bias-error">
          <p>⚠ {error}</p>
          <button className="btn btn-secondary" onClick={() => navigate(`/candidates/${jobId}`)}>← Back to Candidates</button>
        </div>
      )}

      {data && !loading && (
        <div className="bias-body">

          {/* Advisory Alert */}
          {data.hasAdvisory && (
            <div className="bias-advisory-alert animate-fadeIn">
              <div className="baa-icon">⚠</div>
              <div className="baa-content">
                <h3>Demographic Parity Advisory</h3>
                <p>
                  The following categories show greater than 5% deviation between your shortlist and the full applicant pool.
                  Consider whether these patterns are explained by job-related criteria.
                </p>
                <ul className="baa-list">
                  {data.advisories?.map((adv, i) => (
                    <li key={i}>
                      <strong>{adv.category}: {adv.type}</strong>
                      {' — '}Applicant pool: <strong>{adv.poolPct}%</strong>
                      {' | '}Shortlist: <strong>{adv.shortlistPct}%</strong>
                      {' | '}Deviation: <strong className="deviation-value">↑{adv.deviationPct}%</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {!data.hasAdvisory && (
            <div className="bias-clear-alert animate-fadeIn">
              <span>✓</span>
              <div>
                <strong>No Significant Deviations Detected</strong>
                <p>Your shortlist demographics are within 5% of the applicant pool across all measured categories. No advisory to surface.</p>
              </div>
            </div>
          )}

          {/* Charts */}
          <div className="bias-charts-section">
            <div className="bias-chart-card">
              <BiasChart
                data={data.chartData?.gender || []}
                title="Gender Distribution"
                threshold={5}
              />
            </div>
            <div className="bias-chart-card">
              <BiasChart
                data={data.chartData?.ethnicity || []}
                title="Ethnic / Racial Distribution"
                threshold={5}
              />
            </div>
          </div>

          {/* Pool vs Shortlist raw table */}
          <div className="bias-detail-section">
            <h3 className="bds-title">Detailed Breakdown</h3>
            <div className="bias-tables">
              <BiasDetailTable title="Gender" data={data.chartData?.gender || []} />
              <BiasDetailTable title="Ethnicity" data={data.chartData?.ethnicity || []} />
            </div>
          </div>

          {/* Footer disclaimer */}
          <div className="bias-footer-note">
            <strong>Important:</strong> This tool does not perform legal disparate impact analysis. Consult your legal and
            HR teams for formal compliance reviews. This prototype analysis is illustrative only and uses simplified statistical
            thresholds. Real-world analysis requires validated statistical methodology.
          </div>
        </div>
      )}

      {/* Action bar */}
      <div className="bias-action-bar">
        <button className="btn btn-secondary" onClick={() => navigate(`/candidates/${jobId}`)}>
          ← Review Candidates
        </button>
        <button className="btn btn-primary" onClick={handleNewScreening}>
          Start New Screening
        </button>
      </div>
    </div>
  );
}

function BiasDetailTable({ title, data }) {
  if (!data || data.length === 0) return null;
  return (
    <div className="bias-detail-table">
      <h4 className="bdt-title">{title}</h4>
      <table className="bdt-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Applicant Pool</th>
            <th>Shortlist</th>
            <th>Deviation</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const dev = Math.abs((row.applicantPool || 0) - (row.shortlist || 0));
            const isFlag = dev > 5;
            return (
              <tr key={i} className={isFlag ? 'bdt-flagged' : ''}>
                <td>{row.category}</td>
                <td>{row.applicantPool?.toFixed(1) ?? '—'}%</td>
                <td>{row.shortlist !== null ? `${row.shortlist?.toFixed(1)}%` : '—'}</td>
                <td className={isFlag ? 'bdt-flag-cell' : ''}>
                  {isFlag ? `⚠ ${dev.toFixed(1)}%` : `${dev.toFixed(1)}%`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
