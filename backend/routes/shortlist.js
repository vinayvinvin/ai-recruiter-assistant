const express = require('express');
const router = express.Router();
const store = require('../state/store');
const mockCandidates = require('../data/mockCandidates');

const VALID_DECISIONS = ['accepted', 'hold', 'rejected'];

const VALID_REASONS = {
  accepted: ['Strong Technical Match', 'Exceptional Experience', 'Culture Fit', 'Diverse Background', 'Meets All Requirements'],
  hold:     ['Pending Additional Review', 'Awaiting References', 'Salary Alignment Needed', 'Timeline Mismatch', 'Second Opinion Needed'],
  rejected: ['Missing Core Skills', 'Insufficient Experience', 'Eligibility Issue', 'Overqualified for Role', 'Better-Fit Candidate Selected']
};

// POST /api/shortlist/decision — record a recruiter decision for one candidate
router.post('/decision', (req, res) => {
  const { jobId, candidateId, decision, reason } = req.body;

  if (!jobId || !candidateId || !decision || !reason) {
    return res.status(400).json({ error: 'jobId, candidateId, decision, and reason are required' });
  }

  if (!VALID_DECISIONS.includes(decision)) {
    return res.status(400).json({ error: `decision must be one of: ${VALID_DECISIONS.join(', ')}` });
  }

  // Ensure rubric is approved
  const rubric = store.rubrics[jobId];
  if (!rubric || !rubric.approved) {
    return res.status(403).json({ error: 'Rubric must be approved before recording decisions.' });
  }

  // Ensure candidate exists
  const candidate = mockCandidates.find(c => c.jobId === jobId && c.id === candidateId);
  if (!candidate) return res.status(404).json({ error: 'Candidate not found' });

  // AI never auto-rejects — only humans can reject
  if (!store.decisions[jobId]) store.decisions[jobId] = {};
  store.decisions[jobId][candidateId] = {
    decision,
    reason,
    timestamp: new Date().toISOString(),
    decidedBy: 'recruiter' // always human
  };

  res.json({
    message: `Decision recorded: ${decision} for ${candidate.name}`,
    candidateId,
    decision,
    reason,
    timestamp: store.decisions[jobId][candidateId].timestamp
  });
});

// POST /api/shortlist/confirm — finalize shortlist for a job
router.post('/confirm', (req, res) => {
  const { jobId } = req.body;
  if (!jobId) return res.status(400).json({ error: 'jobId is required' });

  const rubric = store.rubrics[jobId];
  if (!rubric || !rubric.approved) {
    return res.status(403).json({ error: 'Rubric must be approved first.' });
  }

  const decisions = store.decisions[jobId] || {};
  const acceptedIds = Object.keys(decisions).filter(id => decisions[id].decision === 'accepted');

  if (acceptedIds.length === 0) {
    return res.status(400).json({ error: 'At least one candidate must be accepted before confirming the shortlist.' });
  }

  store.shortlists[jobId] = {
    confirmed: true,
    confirmedAt: new Date().toISOString(),
    acceptedCount: acceptedIds.length
  };

  res.json({
    message: 'Shortlist confirmed. Bias analysis is now available.',
    jobId,
    acceptedCount: acceptedIds.length,
    confirmedAt: store.shortlists[jobId].confirmedAt
  });
});

// GET /api/shortlist/reasons — return valid reason codes
router.get('/reasons', (_req, res) => {
  res.json(VALID_REASONS);
});

module.exports = router;
