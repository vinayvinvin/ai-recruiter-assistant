// In-memory store shared across routes (simulates a lightweight DB for prototype)
const store = {
  rubrics: {},           // { [jobId]: rubricObject }
  decisions: {},         // { [jobId]: { [candidateId]: { decision, reason, timestamp } } }
  shortlists: {},        // { [jobId]: boolean }
  scoredCandidates: {},  // { [jobId]: { candidates: [...], scoredAt, mode } }
  scoringPromises: {},   // { [jobId]: Promise } — deduplicate concurrent fetch calls
  customJobs: [],        // Array of user-created job objects
  customJobCandidates: {}, // { [jobId]: [...candidates] } for custom positions
};

module.exports = store;
