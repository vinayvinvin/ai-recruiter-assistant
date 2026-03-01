const express = require('express');
const router  = express.Router();
const aiService = require('../services/aiService');

// GET /api/config/status — returns Azure OpenAI configuration status
// Used by frontend to show the AI mode indicator (green/orange badge)
router.get('/status', (_req, res) => {
  res.json(aiService.getConfigStatus());
});

module.exports = router;
