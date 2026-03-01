require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] }));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────
app.use('/api/jobs',      require('./routes/jobs'));
app.use('/api/rubric',    require('./routes/rubric'));
app.use('/api/candidates',require('./routes/candidates'));
app.use('/api/shortlist', require('./routes/shortlist'));
app.use('/api/bias',      require('./routes/bias'));
app.use('/api/config',    require('./routes/config'));

// Health check
app.get('/api/health', (_req, res) => {
  const { isConfigured, mode } = require('./services/aiService').getConfigStatus();
  res.json({
    status: 'ok',
    message: 'AI Recruiter Assistant API is running',
    version: '1.0.0',
    aiMode: mode,
    azureConfigured: isConfigured,
    endpoints: [
      'GET  /api/jobs',
      'GET  /api/jobs/:id',
      'POST /api/rubric/generate',
      'GET  /api/rubric/:jobId',
      'PUT  /api/rubric/:jobId/approve',
      'GET  /api/candidates/:jobId',
      'POST /api/shortlist/decision',
      'POST /api/shortlist/confirm',
      'GET  /api/bias/:jobId',
      'GET  /api/config/status',
    ],
    timestamp: new Date().toISOString()
  });
});

// 404
app.use((_req, res) => res.status(404).json({ error: 'Endpoint not found' }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', detail: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  const { isConfigured, mode, details } = require('./services/aiService').getConfigStatus();
  console.log(`\n  AI Recruiter Assistant API`);
  console.log(`  Running on http://localhost:${PORT}`);
  console.log(`  Health:   http://localhost:${PORT}/api/health`);
  console.log(`  Config:   http://localhost:${PORT}/api/config/status`);
  console.log(`  AI Mode:  ${mode === 'azure' ? '\x1b[32m● Azure OpenAI Active\x1b[0m' : '\x1b[33m● Mock Responses Active\x1b[0m'}`);
  if (isConfigured) {
    console.log(`  Endpoint: ${details.endpoint}`);
    console.log(`  Deploy:   ${details.deployment}`);
  } else {
    console.log(`  \x1b[33mTo enable Azure OpenAI, add credentials to backend/.env\x1b[0m`);
  }
  console.log();
});

module.exports = app;
