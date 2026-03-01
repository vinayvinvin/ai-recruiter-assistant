import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { getCandidates, recordDecision as apiRecordDecision, confirmShortlist } from '../services/api';
import CandidateCard from '../components/CandidateCard/CandidateCard';
import ResumeViewer from '../components/ResumeViewer/ResumeViewer';
import DecisionModal from '../components/DecisionModal/DecisionModal';
import LoadingOverlay from '../components/LoadingOverlay/LoadingOverlay';
import './CandidateDashboardPage.css';

const TIERS = [
  { key: 'top',      label: 'Top Tier',    desc: 'Score >85%',  colorClass: 'tier-top' },
  { key: 'review',   label: 'Review Zone', desc: 'Score 60–85%', colorClass: 'tier-review' },
  { key: 'longtail', label: 'Long-Tail',   desc: 'Score <60%',  colorClass: 'tier-longtail' },
];

export default function CandidateDashboardPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const {
    selectedJob, rubric, rubricApproved,
    setCandidates, candidates, recordDecision,
    decisions, setShortlistConfirmed,
    setLoading, loading, addToast
  } = useAppContext();

  const [tiers, setTiers]                     = useState({ top: [], review: [], longtail: [] });
  const [activeTab, setActiveTab]             = useState('top');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [modalData, setModalData]             = useState(null);
  const [confirming, setConfirming]           = useState(false);
  const [confirmed, setConfirmed]             = useState(false);
  const [diversityWarning, setDiversityWarning] = useState(false); // eslint-disable-line
  const [fetchError, setFetchError]           = useState('');
  const [scoringMode, setScoringMode]         = useState(null); // 'azure' | 'mock'

  // Load candidates
  useEffect(() => {
    setLoading(true);
    getCandidates(jobId)
      .then(data => {
        setCandidates(data.candidates || []);
        setTiers(data.tiers || { top: [], review: [], longtail: [] });
        setScoringMode(data.scoringMode || 'mock');
        if (data.scoringMode === 'azure') {
          addToast('success', 'Candidates scored by Azure OpenAI', { title: 'AI Scoring Complete', duration: 4000 });
        } else {
          addToast('info', 'Azure OpenAI not configured — showing mock scores', { title: 'Mock Mode Active', duration: 4000 });
        }
        setLoading(false);
      })
      .catch(err => {
        if (err.response?.status === 403) {
          navigate(`/rubric/${jobId}`);
        } else {
          setFetchError('Failed to load candidates. Is the backend running?');
          addToast('error', err.message || 'Failed to load candidates', { title: 'Candidate Load Error' });
        }
        setLoading(false);
      });
  }, [jobId]); // eslint-disable-line

  // Merge decisions into tier data
  const mergedTiers = React.useMemo(() => {
    const merge = (list) => list.map(c => ({
      ...c,
      decision: decisions[c.id]?.decision || c.decision,
      decisionReason: decisions[c.id]?.reason || c.decisionReason
    }));
    return { top: merge(tiers.top), review: merge(tiers.review), longtail: merge(tiers.longtail) };
  }, [tiers, decisions]);

  const currentTierCandidates = mergedTiers[activeTab] || [];

  const acceptedCount = Object.values(decisions).filter(d => d.decision === 'accepted').length;
  const decidedCount  = Object.keys(decisions).length;
  const totalCount    = (tiers.top?.length || 0) + (tiers.review?.length || 0) + (tiers.longtail?.length || 0);

  // Get merged candidate for panel
  const mergedSelected = selectedCandidate
    ? { ...selectedCandidate,
        decision: decisions[selectedCandidate.id]?.decision || selectedCandidate.decision,
        decisionReason: decisions[selectedCandidate.id]?.reason || selectedCandidate.decisionReason }
    : null;

  function handleSelectCandidate(candidate) {
    setSelectedCandidate(candidate);
  }

  function handleOpenDecisionModal(preDecision = null) {
    if (!selectedCandidate) return;
    setModalData({
      ...mergedSelected,
      decision: preDecision || mergedSelected?.decision,
    });
  }

  async function handleDecisionConfirm(decision, reason) {
    if (!selectedCandidate) return;
    setModalData(null);
    try {
      await apiRecordDecision(jobId, selectedCandidate.id, decision, reason);
      recordDecision(selectedCandidate.id, decision, reason);
    } catch (e) {
      // Still update local state even if API call fails (prototype resilience)
      recordDecision(selectedCandidate.id, decision, reason);
    }
  }

  async function handleConfirmShortlist() {
    if (acceptedCount === 0) return;
    setConfirming(true);
    try {
      await confirmShortlist(jobId);
    } catch (e) { /* prototype: continue anyway */ }
    setShortlistConfirmed(true);
    setConfirmed(true);
    await new Promise(r => setTimeout(r, 1200));
    navigate(`/bias/${jobId}`);
  }

  if (fetchError) {
    return (
      <div className="dashboard-page">
        <div className="page-err-msg">
          <p>⚠ {fetchError}</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>← Back to Jobs</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <LoadingOverlay
        visible={loading}
        message="AI is scoring candidates..."
        subMessages={[
          'Parsing resumes...',
          'Matching skills to rubric...',
          'Scoring Core Skills...',
          'Scoring Experience Depth...',
          'Generating explanations...',
          'Applying eligibility checks...',
          'Sorting into tiers...'
        ]}
      />

      {/* Header */}
      <div className="dashboard-header">
        <div className="dh-inner">
          <div>
            <div className="dh-breadcrumb">
              <button className="breadcrumb-link" onClick={() => navigate('/')}>← Jobs</button>
              <span className="bc-sep">/</span>
              <button className="breadcrumb-link" onClick={() => navigate(`/rubric/${jobId}`)}>Rubric</button>
              <span className="bc-sep">/</span>
              <span>Candidate Review</span>
            </div>
            <h1 className="dh-title">{selectedJob?.title || 'Candidate Review'}</h1>
            <p className="dh-subtitle">{selectedJob?.department} · {selectedJob?.location}</p>
          </div>
          <div className="dh-meta">
            <div className="dh-rubric-badge">
              <span className="rubric-approved-badge">🔒 Rubric Approved</span>
              {scoringMode && (
                <span className={`scoring-mode-badge ${scoringMode === 'azure' ? 'sm-azure' : 'sm-mock'}`}>
                  {scoringMode === 'azure' ? '✦ AI Scored' : '◎ Mock Scores'}
                </span>
              )}
            </div>
            <div className="dh-stats">
              <div className="dh-stat">
                <span className="dh-stat-num dh-num-top">{tiers.top?.length || 0}</span>
                <span className="dh-stat-lbl">Top Tier</span>
              </div>
              <div className="dh-stat">
                <span className="dh-stat-num dh-num-review">{tiers.review?.length || 0}</span>
                <span className="dh-stat-lbl">Review Zone</span>
              </div>
              <div className="dh-stat">
                <span className="dh-stat-num dh-num-longtail">{tiers.longtail?.length || 0}</span>
                <span className="dh-stat-lbl">Long-Tail</span>
              </div>
              <div className="dh-stat">
                <span className="dh-stat-num">{decidedCount}/{totalCount}</span>
                <span className="dh-stat-lbl">Reviewed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Human authority banner */}
      <div className="ai-advisory-banner">
        <span className="aab-icon">ℹ</span>
        <span>AI scores are advisory only. You control all accept / hold / reject decisions. No candidate is automatically eliminated.</span>
      </div>

      {/* Main layout: left = candidates, right = resume panel */}
      <div className="dashboard-body">
        <div className={`candidates-pane ${selectedCandidate ? 'panel-open' : ''}`}>

          {/* Tier tabs */}
          <div className="tier-tabs">
            {TIERS.map(t => (
              <button
                key={t.key}
                className={`tier-tab ${t.colorClass} ${activeTab === t.key ? 'active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                <span className="tier-tab-label">{t.label}</span>
                <span className="tier-tab-count">{mergedTiers[t.key]?.length || 0}</span>
                <span className="tier-tab-desc">{t.desc}</span>
              </button>
            ))}
          </div>

          {/* Candidate grid */}
          <div className="candidates-grid">
            {currentTierCandidates.length === 0 && (
              <div className="empty-tier">No candidates in this tier.</div>
            )}
            {currentTierCandidates.map((c, i) => (
              <div key={c.id} style={{ animationDelay: `${i * 0.05}s` }} className="animate-fadeIn">
                <CandidateCard
                  candidate={c}
                  selected={selectedCandidate?.id === c.id}
                  onClick={() => handleSelectCandidate(c)}
                />
              </div>
            ))}
          </div>

          {/* Bottom action bar */}
          <div className="dashboard-action-bar">
            <div className="dab-left">
              <span className="dab-decision-count">
                {acceptedCount > 0
                  ? <><strong>{acceptedCount}</strong> candidate{acceptedCount !== 1 ? 's' : ''} accepted</>
                  : 'No candidates accepted yet'}
              </span>
            </div>
            <div className="dab-right">
              {!confirmed ? (
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleConfirmShortlist}
                  disabled={acceptedCount === 0 || confirming}
                >
                  {confirming
                    ? <><span className="btn-spinner" /> Confirming…</>
                    : <>Confirm Shortlist ({acceptedCount}) →</>}
                </button>
              ) : (
                <div className="shortlist-confirmed-msg animate-fadeIn">
                  ✓ Shortlist Confirmed — Redirecting to Bias Report…
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume viewer panel */}
        {selectedCandidate && (
          <ResumeViewer
            candidate={mergedSelected}
            rubric={rubric}
            onDecision={(preDecision) => handleOpenDecisionModal(preDecision)}
            onClose={() => setSelectedCandidate(null)}
          />
        )}
      </div>

      {/* Decision Modal */}
      {modalData && (
        <DecisionModal
          candidate={modalData}
          onConfirm={handleDecisionConfirm}
          onClose={() => setModalData(null)}
        />
      )}
    </div>
  );
}
