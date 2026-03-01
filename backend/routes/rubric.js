const express = require('express');
const router = express.Router();
const store = require('../state/store');
const aiService = require('../services/aiService');
const mockJobs = require('../data/mockJobs');

// POST /api/rubric/generate — AI generates rubric for a job
router.post('/generate', async (req, res) => {
  const { jobId } = req.body;
  if (!jobId) return res.status(400).json({ error: 'jobId is required' });

  const job = mockJobs.find(j => j.id === jobId);
  if (!job) return res.status(404).json({ error: 'Job not found' });

  try {
    const rubric = await aiService.generateRubric(jobId);
    store.rubrics[jobId] = rubric; // cache in store
    res.json({ rubric, message: 'AI rubric generated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rubric/:jobId — get current rubric for a job
router.get('/:jobId', (req, res) => {
  const { jobId } = req.params;
  const rubric = store.rubrics[jobId];
  if (!rubric) return res.status(404).json({ error: 'No rubric found for this job. Generate one first.' });
  res.json(rubric);
});

// PUT /api/rubric/:jobId/approve — recruiter approves (or saves edits to) the rubric
router.put('/:jobId/approve', (req, res) => {
  const { jobId } = req.params;
  const { categories } = req.body;

  if (!categories || !Array.isArray(categories)) {
    return res.status(400).json({ error: 'categories array is required' });
  }

  // Validate weights sum to 100
  const { valid, total } = aiService.validateWeights(categories);
  if (!valid) {
    return res.status(400).json({
      error: `Rubric weights must sum to 100. Current total: ${total}`,
      total
    });
  }

  // Check each category has a positive weight
  const invalid = categories.find(c => Number(c.weight) <= 0);
  if (invalid) {
    return res.status(400).json({ error: `Category "${invalid.name}" must have a weight greater than 0` });
  }

  const existing = store.rubrics[jobId] || {};
  const approved = {
    ...existing,
    jobId,
    categories,
    approved: true,
    approvedAt: new Date().toISOString()
  };

  store.rubrics[jobId] = approved;

  // Invalidate any previously cached scored candidates so they are re-scored
  // against the newly approved (potentially re-weighted) rubric
  delete store.scoredCandidates[jobId];
  delete store.scoringPromises[jobId];

  res.json({ rubric: approved, message: 'Rubric approved. Candidate screening is now unlocked.' });
});

module.exports = router;
