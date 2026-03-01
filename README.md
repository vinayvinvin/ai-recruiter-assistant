# AI-Powered Recruiter Assistant

A full-stack prototype for Microsoft recruiters combining structured AI scoring, human-in-the-loop decision making, and real-time demographic parity advisory.

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Start the Backend
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

### 4. Start the Frontend (new terminal)
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

---

## Four-Screen Workflow

| Step | Screen | Purpose |
|------|--------|---------|
| 1 | **Job Selection** | Browse open roles, select one to begin screening |
| 2 | **Rubric Builder** | Review AI-extracted criteria, adjust weights (must sum to 100%), approve |
| 3 | **Candidate Dashboard** | Review 3-tier candidate cards, open resume panels, Accept / Hold / Reject each candidate |
| 4 | **Bias Report** | View demographic parity charts, review any advisory flags before closing |

---

## Architecture

```
AI-Powered Recruiter Assistant/
├── backend/                    # Node.js + Express API
│   ├── server.js               # Express app, route mounting
│   ├── state/store.js          # In-memory runtime state
│   ├── data/
│   │   ├── mockJobs.js         # 3 Microsoft-style job descriptions
│   │   ├── mockCandidates.js   # 30 candidates (10 per job)
│   │   └── mockDemographics.js # Pool demographics per job
│   ├── services/aiService.js   # Mock Azure OpenAI layer
│   └── routes/
│       ├── jobs.js             # GET /api/jobs, /api/jobs/:id
│       ├── rubric.js           # POST /generate, GET /:jobId, PUT /:jobId/approve
│       ├── candidates.js       # GET /:jobId (gate-guarded), /:jobId/:candidateId
│       ├── shortlist.js        # POST /decision, /confirm, GET /reasons
│       └── bias.js             # GET /:jobId → demographic parity analysis
│
└── frontend/                   # React 18 (CRA) SPA
    └── src/
        ├── App.js              # BrowserRouter + 4 routes
        ├── context/AppContext.js  # Shared state (jobs, rubric, decisions, bias)
        ├── services/api.js     # Axios wrappers for all API calls
        ├── pages/              # 4 page components + CSS
        └── components/         # Navigation, CandidateCard, ResumeViewer,
                                #   DecisionModal, LoadingOverlay, BiasChart
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/jobs` | List all open positions |
| GET | `/api/jobs/:id` | Job detail with extracted signals |
| POST | `/api/rubric/generate` | AI-generate rubric for a job |
| GET | `/api/rubric/:jobId` | Get current rubric |
| PUT | `/api/rubric/:jobId/approve` | Approve rubric (validates weights = 100) |
| GET | `/api/candidates/:jobId` | Tiered candidates (requires approved rubric) |
| GET | `/api/candidates/:jobId/:candidateId` | Single candidate detail |
| POST | `/api/shortlist/decision` | Record Accept / Hold / Reject |
| POST | `/api/shortlist/confirm` | Confirm shortlist (requires ≥1 accepted) |
| GET | `/api/shortlist/reasons` | Reason code lists |
| GET | `/api/bias/:jobId` | Demographic parity analysis |

---

## Key Design Decisions

- **No auto-rejection**: All decisions are explicitly made by the recruiter. AI scores are advisory.
- **Rubric gate**: Candidates cannot be loaded until the rubric is approved (HTTP 403 otherwise).
- **Compliance notice**: Bold disclaimer on every rejection decision: "AI has not made this decision."
- **Bias threshold**: 5% absolute deviation between shortlist and applicant pool triggers an advisory flag.
- **In-memory store**: No database needed for the prototype — state resets on server restart.
- **Mock AI layer**: `services/aiService.js` simulates Azure OpenAI with realistic latency. Swap in real calls to `@azure/openai` when ready.

---

## Future Azure OpenAI Integration

Replace `backend/services/aiService.js` with live API calls:

```javascript
const { OpenAIClient, AzureKeyCredential } = require('@azure/openai');
const client = new OpenAIClient(process.env.AZURE_OPENAI_ENDPOINT, new AzureKeyCredential(process.env.AZURE_OPENAI_API_KEY));
// Use GPT-4 to generate rubrics and score resumes
```

---

## Compliance & Ethics Notes

- Demographic data used for monitoring only, never for scoring
- Recruiter retains full authority on all hiring decisions
- Advisory flags prompt reflection, not automatic intervention
- No protected characteristics appear in the scoring rubric
