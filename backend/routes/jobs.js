const express = require('express');
const router = express.Router();
const mockJobs = require('../data/mockJobs');
const store = require('../state/store');
const { generateCandidatesForCustomJob } = require('../data/candidateGenerator');

// GET /api/jobs — list all jobs (built-in + custom)
router.get('/', (_req, res) => {
  const allJobs = [...mockJobs, ...store.customJobs];
  const summary = allJobs.map(({ id, title, department, team, location, postedDate, closingDate, applicantCount, status, seniority, workAuth }) => ({
    id, title, department, team, location, postedDate, closingDate, applicantCount, status, seniority, workAuth
  }));
  res.json({ jobs: summary, total: summary.length });
});

// GET /api/jobs/:id — get single job with full details
router.get('/:id', (req, res) => {
  const allJobs = [...mockJobs, ...store.customJobs];
  const job = allJobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

// POST /api/jobs — create a new job position
router.post('/', (req, res) => {
  const { title, department, team, location, seniority, workAuth, description, requirements, applicantCount } = req.body;

  if (!title || !department) {
    return res.status(400).json({ error: 'title and department are required' });
  }

  const id = `job-custom-${Date.now()}`;
  const count = Math.min(500, Math.max(10, Number(applicantCount) || 50));

  const job = {
    id,
    title:       String(title).trim().slice(0, 100),
    department:  String(department).trim().slice(0, 80),
    team:        team ? String(team).trim().slice(0, 80) : String(department).trim().slice(0, 80),
    location:    location ? String(location).trim() : 'Redmond, WA (Hybrid)',
    postedDate:  new Date().toISOString().split('T')[0],
    closingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    applicantCount: count,
    status:      'active',
    seniority:   seniority ? String(seniority).trim() : 'Mid-level',
    workAuth:    workAuth  ? String(workAuth).trim()  : 'All Authorized',
    description: description ? String(description).trim().slice(0, 2000) : `${title} role.`,
    responsibilities: [],
    requirements: Array.isArray(requirements)
      ? requirements.filter(Boolean).map(r => String(r).trim()).slice(0, 10)
      : (requirements ? [String(requirements).trim()] : []),
    preferredQualifications: [],
    extractedSkills:  [],
    senioritySignals: [],
    rolePriorities:   [],
  };

  store.customJobs.push(job);
  store.customJobCandidates[id] = generateCandidatesForCustomJob(id, job, count);

  res.status(201).json({ job, message: 'Position created successfully.' });
});

module.exports = router;
