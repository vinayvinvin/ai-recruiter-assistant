const express = require('express');
const router = express.Router();
const store = require('../state/store');
const mockCandidates = require('../data/mockCandidates');
const aiService = require('../services/aiService');

// GET /api/candidates/:jobId — return all candidates (LLM-scored or mock-fallback)
router.get('/:jobId', async (req, res) => {
  const { jobId } = req.params;

  // Compliance gate: rubric must be approved before candidate screening
  const rubric = store.rubrics[jobId];
  if (!rubric || !rubric.approved) {
    return res.status(403).json({
      error: 'Rubric must be approved before candidate screening can begin.',
      rubricApproved: false
    });
  }

  try {
    let rawCandidates;

    if (store.scoredCandidates[jobId]) {
      // Use cached scored results
      rawCandidates = store.scoredCandidates[jobId].candidates;
    } else if (store.scoringPromises[jobId]) {
      // Another request already started scoring — wait for it
      rawCandidates = await store.scoringPromises[jobId];
    } else {
      // Kick off scoring (LLM or mock fallback)
      const mockBase = mockCandidates.filter(c => c.jobId === jobId);
      const base = mockBase.length > 0
        ? mockBase
        : (store.customJobCandidates[jobId] || []);
      const promise = aiService.scoreAllCandidates(base, rubric)
        .then(scored => {
          store.scoredCandidates[jobId] = {
            candidates: scored,
            scoredAt: new Date().toISOString(),
            mode: aiService.isConfigured() ? 'azure' : 'mock',
          };
          delete store.scoringPromises[jobId];
          return scored;
        })
        .catch(err => {
          console.error('[candidates] Scoring pipeline failed, using mock:', err.message);
          delete store.scoringPromises[jobId];
          return base.map(c => ({ ...c, scoredByMock: true }));
        });
      store.scoringPromises[jobId] = promise;
      rawCandidates = await promise;
    }

    // Merge stored decisions
    const decisions = store.decisions[jobId] || {};
    const enriched = rawCandidates.map(c => ({
      ...c,
      decision: decisions[c.id]?.decision || c.decision,
      decisionReason: decisions[c.id]?.reason || c.decisionReason,
      decisionTimestamp: decisions[c.id]?.timestamp || null,
    }));

    const tiers = {
      top:      enriched.filter(c => c.tier === 'top'),
      review:   enriched.filter(c => c.tier === 'review'),
      longtail: enriched.filter(c => c.tier === 'longtail'),
    };

    const scoringMode = store.scoredCandidates[jobId]?.mode || 'mock';

    res.json({
      jobId,
      rubricApproved: true,
      total: enriched.length,
      tiers,
      candidates: enriched,
      scoringMode,
    });
  } catch (err) {
    console.error('[candidates] Unexpected error:', err);
    res.status(500).json({ error: 'Failed to load candidates', detail: err.message });
  }
});

// GET /api/candidates/:jobId/:candidateId — get one candidate detail
router.get('/:jobId/:candidateId', (req, res) => {
  const { jobId, candidateId } = req.params;

  const rubric = store.rubrics[jobId];
  if (!rubric || !rubric.approved) {
    return res.status(403).json({ error: 'Rubric must be approved first.' });
  }

  // Prefer LLM-scored version if available, fallback to mock
  const scored = store.scoredCandidates[jobId]?.candidates || mockCandidates;
  const candidate = scored.find(c => c.jobId === jobId && c.id === candidateId);
  if (!candidate) return res.status(404).json({ error: 'Candidate not found' });

  const decisions = store.decisions[jobId] || {};
  const result = {
    ...candidate,
    decision: decisions[candidateId]?.decision || candidate.decision,
    decisionReason: decisions[candidateId]?.reason || candidate.decisionReason,
    decisionTimestamp: decisions[candidateId]?.timestamp || null,
  };

  res.json(result);
});

module.exports = router;
