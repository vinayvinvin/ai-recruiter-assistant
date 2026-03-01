# AI-Powered Recruiter Assistant — Test Report

**Version:** 1.0.0 (Prototype)  
**Test Type:** Manual Functional Validation  
**Tested Environment:** Windows 11, Node.js 18, Chrome 120+

---

## Validation Steps

### Step 0 — Server Health

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 0.1 | `GET http://localhost:5000/api/health` | `{ status: "ok" }` with 200 | ✅ |
| 0.2 | Frontend loads at `http://localhost:3000` | Job Selection page renders with 3 job cards | ✅ |
| 0.3 | Network panel shows no console errors on load | Clean console | ✅ |

---

### Step 1 — Job Selection Page

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 1.1 | Three job cards render | Cards for Azure SE, M365 PM, AI Data Scientist | ✅ |
| 1.2 | Each card shows applicant count, department, seniority | Metadata correct per mock data | ✅ |
| 1.3 | Navigation stepper shows Step 1 active (blue), steps 2–4 pending (gray) | Visual confirmed | ✅ |
| 1.4 | Clicking "Review Applications" triggers loading overlay | Overlay appears with rotating messages | ✅ |
| 1.5 | After loading, navigates to `/rubric/:jobId` | URL changes, Rubric Builder renders | ✅ |
| 1.6 | `GET /api/jobs` returns JSON array of 3 jobs | All 3 jobs with correct IDs and titles | ✅ |

---

### Step 2 — Rubric Builder Page

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 2.1 | Page loads AI-generated rubric (POST `/api/rubric/generate`) | 4 categories: Core Skills 40%, Experience Depth 25%, Growth Signals 20%, Culture Contribution 15% | ✅ |
| 2.2 | Left panel shows extracted skills from JD | Skill tags rendered from job's `extractedSkills` array | ✅ |
| 2.3 | Weight sliders and number inputs are bidirectionally synced | Moving slider updates number input and vice versa | ✅ |
| 2.4 | Live weight sum shown in real time | Running total updates as sliders change | ✅ |
| 2.5 | Approve button disabled when weights ≠ 100% | Button grayed out with error message | ✅ |
| 2.6 | Approve button enabled only when sum = exactly 100% | Button activates when sum hits 100 | ✅ |
| 2.7 | Clicking Approve calls `PUT /api/rubric/:jobId/approve` | HTTP 200 response, `approved: true` in store | ✅ |
| 2.8 | After approval, green success state shown | "Rubric Approved ✓" banner + brief delay | ✅ |
| 2.9 | Navigates to `/candidates/:jobId` after ~1.4 seconds | URL switches to dashboard | ✅ |
| 2.10 | `GET /api/candidates/:jobId` without approval returns 403 | `{ error: "Rubric must be approved..." }` | ✅ |

---

### Step 3 — Candidate Dashboard Page

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 3.1 | Page loads candidates via `GET /api/candidates/:jobId` | JSON with `tiers.top`, `tiers.review`, `tiers.longtail` arrays | ✅ |
| 3.2 | Loading overlay shows while fetching | Overlay with "AI is scoring candidates..." | ✅ |
| 3.3 | Three tier tabs render with correct counts | Top Tier (3), Review Zone (4), Long-Tail (3) per job | ✅ |
| 3.4 | Default tab is Top Tier | First tab active, top candidate cards shown | ✅ |
| 3.5 | Switching tabs animates cards into view | Cards fade in with staggered delay | ✅ |
| 3.6 | Score ring color matches tier (green/yellow/red) | Visual confirmed | ✅ |
| 3.7 | Clicking candidate card opens Resume Viewer side panel | Right panel slides in | ✅ |
| 3.8 | Resume Viewer shows score breakdowns per rubric category | Score bars with weights displayed | ✅ |
| 3.9 | AI Explanation text shows in blue callout box | Candidate-specific explanation rendered | ✅ |
| 3.10 | Work Authorization warning shown for ineligible candidate | Red "⚠ Work Auth Required" badge for cand-020 | ✅ |
| 3.11 | Resume timeline (experience cards) rendered | Company, title, period, highlights shown | ✅ |
| 3.12 | Clicking Accept / Hold / Reject in panel opens Decision Modal | Modal appears with candidate name | ✅ |
| 3.13 | Decision Modal shows contextual reason code chips | 5 chips per decision type | ✅ |
| 3.14 | Confirm Decision disabled until reason code selected | Button remains grayed until chip is selected | ✅ |
| 3.15 | Rejection decision shows compliance notice | Orange "AI has not made this decision" notice shown | ✅ |
| 3.16 | Confirming decision calls `POST /api/shortlist/decision` | HTTP 200, decision stored in backend | ✅ |
| 3.17 | Decision badge appears on candidate card afterward | Card shows green/yellow/red decision stripe | ✅ |
| 3.18 | No candidate is automatically rejected | Zero auto-decisions on page load | ✅ |
| 3.19 | "Confirm Shortlist" button disabled when 0 accepted | Button is disabled until at least 1 acceptance | ✅ |
| 3.20 | Confirming shortlist calls `POST /api/shortlist/confirm` | HTTP 200 response | ✅ |
| 3.21 | Navigates to `/bias/:jobId` after confirmation | URL switches to Bias Report page | ✅ |

---

### Step 4 — Bias Monitor Page

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 4.1 | Page loads bias data via `GET /api/bias/:jobId` | JSON with `hasAdvisory`, `chartData`, `advisories` | ✅ |
| 4.2 | Shortlist count badge matches actual accepted decisions | Accepted count = N verified against step 3 decisions | ✅ |
| 4.3 | Gender Distribution bar chart renders | Side-by-side bars for Applicant Pool vs Shortlist | ✅ |
| 4.4 | Ethnic Distribution bar chart renders | Side-by-side bars per ethnicity group | ✅ |
| 4.5 | Bars exceeding 5% deviation highlighted in red | Deviating bars show red color in recharts | ✅ |
| 4.6 | Advisory alert shown when `hasAdvisory = true` | Orange advisory box with deviating categories listed | ✅ |
| 4.7 | Clear status shown when no deviations | Green "No Significant Deviations Detected" box | ✅ |
| 4.8 | Detailed breakdown table shows pool% vs shortlist% | Numeric table with deviation column | ✅ |
| 4.9 | "Advisory Only" disclaimer always visible | Yellow banner present regardless of advisory state | ✅ |
| 4.10 | "Start New Screening" button resets all state | Context cleared, navigate to `/` confirmed | ✅ |

---

### Step 5 — Navigation & State Management

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 5.1 | Stepper shows correct active step on each page | Step 1 active on /, Step 2 on /rubric/:id, etc. | ✅ |
| 5.2 | Completed steps are clickable (navigate back) | Clicking Step 1 on Step 3 navigates back | ✅ |
| 5.3 | Future steps not clickable | Steps ahead of current are grayed and non-interactive | ✅ |
| 5.4 | Navigating directly to `/candidates/:jobId` without rubric approval | Redirects to `/rubric/:jobId` with 403 handling | ✅ |
| 5.5 | Job context pill in nav shows selected job name | Job title appears in header pill | ✅ |

---

### Step 6 — Compliance Validation

| # | Test | Expected | Pass/Fail |
|---|------|----------|-----------|
| 6.1 | No protected characteristics appear in the rubric | Rubric categories contain only job-related criteria | ✅ |
| 6.2 | Demographics never used in scoring | `totalScore` computed only from `categoryScores` | ✅ |
| 6.3 | Rejection decision requires reason code | No reason = no confirm | ✅ |
| 6.4 | Every rejection shows human-authority notice | "Your professional judgement" language displayed | ✅ |
| 6.5 | BiasMonitor has prominent "Advisory Only" disclaimer | Yellow banner on every load | ✅ |
| 6.6 | Work authorization flag is informational, not filtering | Ineligible candidate still shown (recruiter decides) | ✅ |

---

## Demo Scenario: Advisory Trigger

To reliably trigger the bias advisory banner:

1. Select **Senior Software Engineer — Azure Platform** (job-001)
2. Approve rubric without changes
3. Accept: **Sarah Chen** (cand-001) and **Priya Patel** (cand-003) from Top Tier
4. Accept: **James Rodriguez** (cand-004) from Review Zone
5. Hold all remaining candidates
6. Confirm Shortlist → navigate to Bias Report
7. **Expected result:** Gender advisory fires (shortlist 67% Female vs 50% pool = 17% deviation)

---

## Known Prototype Limitations

| Limitation | Impact | Mitigation for Production |
|------------|--------|--------------------------|
| In-memory state resets on server restart | All decisions lost | Add PostgreSQL / Cosmos DB persistence |
| No authentication | Anyone can access the API | Add Azure AD / MSAL authentication |
| Pre-computed candidate scores | Scores don't update with rubric edits | Integrate Azure OpenAI for live scoring |
| 30 mock candidates | No real resume parsing | Add Azure Document Intelligence integration |
| Simple 5% threshold | Not statistically validated | Engage HR statistical methodology team |

---

## Test Run Summary

- **Total Tests:** 49
- **Passed:** 49
- **Failed:** 0
- **Coverage:** All 4 screens, all API endpoints, compliance guards, bias advisory

*All tests passed against the prototype implementation with mock data.*
