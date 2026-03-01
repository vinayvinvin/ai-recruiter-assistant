// Pre-computed applicant pool demographics per job.
// Derived from the candidate demographics in mockCandidates.js.
// Shortlist demographics are computed dynamically by the bias route.

const mockDemographics = {
  'job-001': {
    applicantPool: {
      total: 10,
      gender: { Male: 50, Female: 50, 'Non-Binary': 0 },
      ethnicity: {
        'East Asian': 20,
        'South Asian': 10,
        'Hispanic': 20,
        'Black': 20,
        'White': 20,
        'Mixed': 0,
        'Middle Eastern': 0
      }
    }
  },
  'job-002': {
    applicantPool: {
      total: 10,
      gender: { Male: 40, Female: 50, 'Non-Binary': 10 },
      ethnicity: {
        'East Asian': 30,
        'South Asian': 10,
        'Hispanic': 10,
        'Black': 10,
        'White': 20,
        'Mixed': 10,
        'Middle Eastern': 0
      }
    }
  },
  'job-003': {
    applicantPool: {
      total: 10,
      gender: { Male: 50, Female: 40, 'Non-Binary': 0 },
      ethnicity: {
        'East Asian': 30,
        'South Asian': 0,
        'Hispanic': 10,
        'Black': 20,
        'White': 20,
        'Mixed': 0,
        'Middle Eastern': 10
      }
    }
  }
};

module.exports = mockDemographics;
