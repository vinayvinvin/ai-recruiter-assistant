import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

// ── Jobs ──────────────────────────────────────────────────
export const getJobs = () =>
  api.get('/api/jobs').then(r => r.data);

export const getJob = (jobId) =>
  api.get(`/api/jobs/${jobId}`).then(r => r.data);

export const createJob = (jobData) =>
  api.post('/api/jobs', jobData).then(r => r.data);

// ── Rubric ────────────────────────────────────────────────
export const generateRubric = (jobId) =>
  api.post('/api/rubric/generate', { jobId }).then(r => r.data);

export const getRubric = (jobId) =>
  api.get(`/api/rubric/${jobId}`).then(r => r.data);

export const approveRubric = (jobId, categories) =>
  api.put(`/api/rubric/${jobId}/approve`, { categories }).then(r => r.data);

// ── Candidates ────────────────────────────────────────────
export const getCandidates = (jobId) =>
  api.get(`/api/candidates/${jobId}`).then(r => r.data);

export const getCandidate = (jobId, candidateId) =>
  api.get(`/api/candidates/${jobId}/${candidateId}`).then(r => r.data);

// ── Shortlist ─────────────────────────────────────────────
export const recordDecision = (jobId, candidateId, decision, reason) =>
  api.post('/api/shortlist/decision', { jobId, candidateId, decision, reason }).then(r => r.data);

export const confirmShortlist = (jobId) =>
  api.post('/api/shortlist/confirm', { jobId }).then(r => r.data);

export const getReasonCodes = () =>
  api.get('/api/shortlist/reasons').then(r => r.data);

// ── Bias ──────────────────────────────────────────────────
export const getBiasData = (jobId) =>
  api.get(`/api/bias/${jobId}`).then(r => r.data);

// ── Config ────────────────────────────────────────────────
export const getConfigStatus = () =>
  api.get('/api/config/status').then(r => r.data);

export const healthCheck = () =>
  api.get('/api/health').then(r => r.data);

export default api;
