const express = require('express');
const router = express.Router();
const store = require('../state/store');
const mockCandidates = require('../data/mockCandidates');
const mockDemographics = require('../data/mockDemographics');

const DEVIATION_THRESHOLD = 5; // percent

/**
 * Compute demographic percentages from an array of candidate objects.
 */
function computeDemographics(candidates) {
  if (candidates.length === 0) return { gender: {}, ethnicity: {} };

  const genderCounts = {};
  const ethnicityCounts = {};

  candidates.forEach(c => {
    const g = c.demographics?.gender || 'Unknown';
    const e = c.demographics?.ethnicity || 'Unknown';
    genderCounts[g] = (genderCounts[g] || 0) + 1;
    ethnicityCounts[e] = (ethnicityCounts[e] || 0) + 1;
  });

  const toPercent = (counts, total) =>
    Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, Math.round((v / total) * 100)]));

  return {
    gender: toPercent(genderCounts, candidates.length),
    ethnicity: toPercent(ethnicityCounts, candidates.length),
    total: candidates.length
  };
}

/**
 * Detect categories where shortlist deviates >DEVIATION_THRESHOLD% from pool.
 */
function detectDeviations(poolStats, shortlistStats) {
  const advisories = [];

  const checkGroup = (dimension, poolGroup, shortlistGroup) => {
    const allKeys = new Set([...Object.keys(poolGroup), ...Object.keys(shortlistGroup)]);
    allKeys.forEach(key => {
      const poolPct = poolGroup[key] || 0;
      const shortlistPct = shortlistGroup[key] || 0;
      const deviation = Math.abs(poolPct - shortlistPct);
      if (deviation > DEVIATION_THRESHOLD) {
        advisories.push({
          dimension,
          category: key,
          poolPct,
          shortlistPct,
          deviation: Math.round(deviation),
          direction: shortlistPct > poolPct ? 'over-represented' : 'under-represented'
        });
      }
    });
  };

  checkGroup('gender', poolStats.gender, shortlistStats.gender);
  checkGroup('ethnicity', poolStats.ethnicity, shortlistStats.ethnicity);

  return advisories;
}

// GET /api/bias/:jobId — demographic parity analysis
router.get('/:jobId', (req, res) => {
  const { jobId } = req.params;

  const rubric = store.rubrics[jobId];
  if (!rubric || !rubric.approved) {
    return res.status(403).json({ error: 'Rubric must be approved before bias analysis.' });
  }

  const allCandidates = mockCandidates.filter(c => c.jobId === jobId);
  const decisions = store.decisions[jobId] || {};

  const acceptedCandidates = allCandidates.filter(c => decisions[c.id]?.decision === 'accepted');

  // Use pre-computed pool demographics for accuracy (full applicant pool)
  const poolDemographics = mockDemographics[jobId]?.applicantPool || computeDemographics(allCandidates);

  // Compute shortlist demographics dynamically from actual decisions
  const shortlistDemographics = computeDemographics(acceptedCandidates);

  const advisories = detectDeviations(poolDemographics, shortlistDemographics);

  // Build chart-ready data series
  const buildChartData = (dimension) => {
    const allKeys = new Set([
      ...Object.keys(poolDemographics[dimension] || {}),
      ...Object.keys(shortlistDemographics[dimension] || {})
    ]);
    return Array.from(allKeys).map(key => ({
      category: key,
      applicantPool: poolDemographics[dimension]?.[key] || 0,
      shortlist: shortlistDemographics[dimension]?.[key] || 0
    }));
  };

  res.json({
    jobId,
    shortlistConfirmed: !!store.shortlists[jobId]?.confirmed,
    deviationThreshold: DEVIATION_THRESHOLD,
    hasAdvisory: advisories.length > 0,
    advisories,
    applicantPool: {
      ...poolDemographics,
      total: allCandidates.length
    },
    shortlist: {
      ...shortlistDemographics,
      total: acceptedCandidates.length
    },
    chartData: {
      gender: buildChartData('gender'),
      ethnicity: buildChartData('ethnicity')
    },
    disclaimer: 'Advisory only. No automated adjustments are made. The recruiter retains full decision authority.'
  });
});

module.exports = router;
