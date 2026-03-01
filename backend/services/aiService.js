// aiService.js — Azure OpenAI integration with mock fallback
// All LLM calls are server-side only. API keys never reach the frontend.
// Note: dangerouslyAllowBrowser is NOT set — this module runs in Node.js backend only.

const { AzureOpenAI } = require('openai');
const mockJobs = require('../data/mockJobs');

// ── Azure OpenAI client ────────────────────────────────────

function isConfigured() {
  return !!(
    process.env.AZURE_OPENAI_ENDPOINT &&
    process.env.AZURE_OPENAI_API_KEY &&
    process.env.AZURE_OPENAI_DEPLOYMENT
  );
}

function getClient() {
  if (!isConfigured()) return null;
  return new AzureOpenAI({
    endpoint: process.env.AZURE_OPENAI_ENDPOINT,
    apiKey:   process.env.AZURE_OPENAI_API_KEY,
    apiVersion: process.env.AZURE_OPENAI_API_VERSION || '2024-08-01-preview',
    deployment: process.env.AZURE_OPENAI_DEPLOYMENT,
  });
}

function getConfigStatus() {
  const endpoint   = process.env.AZURE_OPENAI_ENDPOINT;
  const apiKey     = process.env.AZURE_OPENAI_API_KEY;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

  const missingFields = [];
  if (!endpoint)   missingFields.push('AZURE_OPENAI_ENDPOINT');
  if (!apiKey)     missingFields.push('AZURE_OPENAI_API_KEY');
  if (!deployment) missingFields.push('AZURE_OPENAI_DEPLOYMENT');

  let endpointDisplay = 'missing';
  if (endpoint) {
    try { endpointDisplay = `detected (${new URL(endpoint).hostname})`; } catch { endpointDisplay = 'detected'; }
  }

  return {
    isConfigured: missingFields.length === 0,
    mode: missingFields.length === 0 ? 'azure' : 'mock',
    details: {
      endpoint:        endpointDisplay,
      apiKey:          apiKey    ? `loaded (…${apiKey.slice(-8)})` : 'missing',
      deployment:      deployment || 'missing',
      sdkInitialized:  missingFields.length === 0,
      apiVersion:      process.env.AZURE_OPENAI_API_VERSION || '2024-08-01-preview',
      environment:     'Node.js backend (server-side — credentials never exposed to browser)',
    },
    missingFields,
  };
}

// ── Candidate scoring ──────────────────────────────────────

const SCORING_SYSTEM_PROMPT =
  `You are a professional talent assessment AI for a recruiter assistant tool.
Score candidates against recruiter-defined rubrics based strictly on resume evidence.
You must return valid JSON only — no markdown, no commentary, no preamble.
Never reject candidates. Never hallucinate experience not present in the resume.
Be fair, objective, and consistent.`;

function buildScoringPrompt(candidate, rubric) {
  const categoriesText = rubric.categories
    .map(c => `- ${c.name} (id: "${c.id}", weight: ${c.weight}%): ${c.description}`)
    .join('\n');

  const rd = candidate.resumeData || {};
  const experienceItems = (rd.experience || candidate.experience || [])
    .map(e => `  • ${e.title} at ${e.company} (${e.period}): ${(e.highlights || []).slice(0, 2).join('; ')}`)
    .join('\n');

  const eduItems = (rd.education || candidate.education || [])
    .map(e => `  • ${e.degree} — ${e.school}${e.year ? ` (${e.year})` : ''}`)
    .join('\n');

  const certs  = (rd.certifications || candidate.certifications || []).join(', ');
  const skills = (candidate.skills || []).join(', ');
  const catIds = rubric.categories.map(c => `\n    "${c.id}": <integer 0-100>`).join(',');

  return `Evaluate this candidate strictly against the rubric below.
Instruction: "${CANDIDATE_SCORING_INSTRUCTION}"

Return ONLY valid JSON with this exact structure (no other text):
{
  "categoryScores": {${catIds}
  },
  "explanation": "<2-3 sentences citing specific resume evidence>"
}

RUBRIC CRITERIA:
${categoriesText}

CANDIDATE RESUME:
Name: ${candidate.name}
Location: ${candidate.location || 'N/A'}
Summary: ${rd.summary || ''}

Work Experience:
${experienceItems || '  (none listed)'}

Education:
${eduItems || '  (none listed)'}

Skills: ${skills || '(none listed)'}
Certifications: ${certs || '(none)'}`;
}

const CANDIDATE_SCORING_INSTRUCTION =
  'Evaluate this candidate strictly against the recruiter-approved rubric. Provide a numeric match score (0–100) per category, a 2–3 sentence explanation referencing specific resume evidence, and a recommended tier (Top >85, Review 60–85, Long-Tail <60). Do not reject candidates. Do not hallucinate experience not present in the resume.';

function computeWeightedScore(categoryScores, rubricCategories) {
  const total = rubricCategories.reduce((sum, cat) => {
    const raw = Number(categoryScores[cat.id]);
    const score = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 50;
    return sum + (score * cat.weight / 100);
  }, 0);
  return Math.round(total);
}

function deriveTier(score) {
  if (score > 85) return 'top';
  if (score >= 60) return 'review';
  return 'longtail';
}

function getMockScore(candidate) {
  return { ...candidate, scoredByMock: true, scoredAt: new Date().toISOString() };
}

async function scoreCandidate(candidate, rubric, attempt = 0) {
  const client = getClient();
  if (!client) return getMockScore(candidate);

  try {
    const completion = await client.chat.completions.create({
      model:   process.env.AZURE_OPENAI_DEPLOYMENT,
      messages: [
        { role: 'system', content: SCORING_SYSTEM_PROMPT },
        { role: 'user',   content: buildScoringPrompt(candidate, rubric) },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 600,
      temperature: 0.2,
    });

    const raw     = completion.choices[0].message.content;
    const parsed  = JSON.parse(raw);
    const catScores = parsed.categoryScores || {};
    const totalScore = computeWeightedScore(catScores, rubric.categories);

    console.log(`[AI] Scored ${candidate.name}: ${totalScore}`);

    return {
      ...candidate,
      categoryScores: catScores,
      totalScore,
      tier:          deriveTier(totalScore),
      explanation:   parsed.explanation || candidate.explanation,
      scoredByAI:    true,
      scoredByMock:  false,
      scoredAt:      new Date().toISOString(),
    };
  } catch (err) {
    console.error(`[AI] Scoring failed for ${candidate.name} (attempt ${attempt + 1}): ${err.message}`);
    if (attempt === 0) {
      console.log('[AI] Retrying in 1s…');
      await delay(1000);
      return scoreCandidate(candidate, rubric, 1);
    }
    console.warn(`[AI] Falling back to mock score for ${candidate.name}`);
    return getMockScore(candidate);
  }
}

/**
 * Score all candidates for a job — parallel LLM calls, per-candidate mock fallback.
 * Candidates with preScored:true already have AI-quality scores and are skipped to
 * avoid unnecessary API calls (only the ~10 hand-crafted originals hit the LLM).
 */
async function scoreAllCandidates(candidates, rubric) {
  if (!isConfigured()) {
    console.log('[AI] Azure OpenAI not configured — using mock scores');
    return candidates.map(c => getMockScore(c));
  }

  const toScore    = candidates.filter(c => !c.preScored);
  const preScored  = candidates.filter(c =>  c.preScored);

  if (toScore.length === 0) {
    console.log(`[AI] All ${candidates.length} candidates are pre-scored — skipping API calls`);
    return candidates.map(c => ({ ...c, scoredByMock: true, scoredAt: new Date().toISOString() }));
  }

  console.log(`[AI] Scoring ${toScore.length} of ${candidates.length} candidates via Azure OpenAI (${preScored.length} pre-scored, skipped)…`);
  const results = await Promise.allSettled(
    toScore.map(c => scoreCandidate(c, rubric))
  );

  const aiById = {};
  results.forEach((r, i) => {
    const c = r.status === 'fulfilled' ? r.value : (() => {
      console.error(`[AI] scoreCandidate settled as rejected for ${toScore[i].name}:`, r.reason);
      return getMockScore(toScore[i]);
    })();
    aiById[c.id] = c;
  });

  return candidates.map(c =>
    c.preScored
      ? { ...c, scoredByMock: true, scoredAt: new Date().toISOString() }
      : (aiById[c.id] || getMockScore(c))
  );
}

/**
 * Simulate an async AI call with realistic delay
 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate a scoring rubric for a given job.
 * Maps job ID to pre-built AI rubric proposals.
 */
async function generateRubric(jobId) {
  await delay(800); // Simulate AI processing time

  const rubricTemplates = {
    'job-001': {
      jobId,
      aiSummary: 'Analysis of this Senior Software Engineer role identifies strong emphasis on cloud infrastructure expertise (Azure) and distributed systems design. Seniority signals point to L62–L64 expectations: architecture decisions, mentoring, and production ownership. Rubric weighted accordingly.',
      categories: [
        { id: 'coreSkills',          name: 'Core Technical Skills',  weight: 40, description: 'Proficiency in C#, TypeScript, Python, Kubernetes, Docker, Azure services, and distributed systems patterns.' },
        { id: 'experienceDepth',     name: 'Experience Depth',       weight: 25, description: 'Years of relevant experience, quality of companies/teams, scope of responsibilities, and production impact.' },
        { id: 'growthSignals',       name: 'Growth Signals',         weight: 20, description: 'Career progression pace, promotions, increasing scope, leadership of work, and learning agility.' },
        { id: 'cultureContribution', name: 'Culture Contribution',   weight: 15, description: 'Open-source contributions, mentoring, knowledge sharing, collaborative work patterns, and community involvement.' }
      ],
      approved: false,
      approvedAt: null
    },
    'job-002': {
      jobId,
      aiSummary: 'This Senior PM role for Microsoft 365 prioritises product strategy and data-driven decision-making at enterprise scale. The role demands strong cross-functional leadership and customer empathy within a large, complex product ecosystem. Rubric reflects these priorities.',
      categories: [
        { id: 'coreSkills',          name: 'Core PM Skills',         weight: 40, description: 'Product strategy, roadmapping, data analysis, A/B testing, spec writing, and agile execution at enterprise scale.' },
        { id: 'experienceDepth',     name: 'Experience Depth',       weight: 25, description: 'Years of PM experience, product scale managed, enterprise SaaS exposure, and track record of shipped features.' },
        { id: 'growthSignals',       name: 'Growth & Leadership',    weight: 20, description: 'Promotions, scope expansion, cross-functional influence, and demonstrable product vision ownership.' },
        { id: 'cultureContribution', name: 'Culture Contribution',   weight: 15, description: 'Mentoring, PM community involvement, thought leadership (blogs/speaking), and collaborative attitude.' }
      ],
      approved: false,
      approvedAt: null
    },
    'job-003': {
      jobId,
      aiSummary: 'This Principal Data Scientist role sits at the intersection of research and product. Strong weight on published research pedigree and production LLM/NLP expertise. Technical leadership scope (mentoring research teams) elevated given Principal-level seniority (L65–L67).',
      categories: [
        { id: 'coreSkills',          name: 'Research & ML Core Skills', weight: 40, description: 'Python, PyTorch/TensorFlow, NLP/LLMs, RLHF, deep learning, and mathematical foundations (linear algebra, probability, optimization).' },
        { id: 'experienceDepth',     name: 'Experience & Publication Depth', weight: 25, description: 'Years in ML/AI research or engineering, publication record at top venues, and production ML systems experience at scale.' },
        { id: 'growthSignals',       name: 'Research Leadership Signals', weight: 20, description: 'Leading research programs, growing research teams, increasing scope, and impact of research on product/industry.' },
        { id: 'cultureContribution', name: 'Community & Mentorship',   weight: 15, description: 'Mentoring researchers, DEI efforts, open-sourcing tools, conference presentations, and collaborative research culture.' }
      ],
      approved: false,
      approvedAt: null
    }
  };

  const rubric = rubricTemplates[jobId];
  if (!rubric) throw new Error(`No rubric template for job ${jobId}`);
  return rubric;
}

/**
 * Validate that rubric weights sum to 100
 */
function validateWeights(categories) {
  const total = categories.reduce((sum, c) => sum + Number(c.weight), 0);
  return { valid: total === 100, total };
}

module.exports = {
  generateRubric,
  validateWeights,
  scoreAllCandidates,
  getConfigStatus,
  isConfigured,
  delay,
};
