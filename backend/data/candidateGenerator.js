'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// Candidate Generator — deterministic bulk candidate pool for prototype demo
// Generates 490 pre-scored candidates per job (10 hand-crafted + 490 = 500 total)
// preScored: true  →  aiService skips re-scoring these, uses provided scores
// ─────────────────────────────────────────────────────────────────────────────

const M = [
  'James','Michael','Robert','Marcus','David','William','Daniel','Matthew','Ryan','Jason',
  'Kevin','Brian','Eric','Justin','Ethan','Andrew','Jordan','Brandon','Nathan','Samuel',
  'Amir','Omar','Ali','Raj','Vikram','Arjun','Sanjay','Wei','Ming','Lucas',
  'Diego','Carlos','Miguel','Alex','Chris','Patrick','Anthony','Aaron','Derek','Isaiah',
  'Kwame','Kofi','Emeka','Tunde','Isaac','Emmanuel','Joshua','Benjamin','Tyler','Leon',
];
const F = [
  'Emily','Jennifer','Sarah','Jessica','Ashley','Rachel','Megan','Lauren','Amanda','Stephanie',
  'Priya','Anita','Neha','Pooja','Aisha','Fatima','Maya','Sofia','Isabella','Zara',
  'Mei','Yuki','Hana','Nina','Zoe','Emma','Olivia','Ava','Sophia','Grace',
  'Michelle','Nicole','Tiffany','Jasmine','Monica','Andrea','Crystal','Amber','Tanya','Faith',
  'Amara','Nia','Comfort','Blessing','Joy','Hope','Lisa','Maria','Diana','Elena',
];
const LAST = [
  'Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Wilson','Taylor','Anderson',
  'Thomas','Jackson','White','Harris','Martin','Thompson','Young','Allen','King','Wright',
  'Scott','Torres','Nguyen','Hill','Flores','Green','Adams','Nelson','Baker','Hall',
  'Rivera','Campbell','Mitchell','Carter','Roberts','Patel','Kumar','Singh','Sharma','Gupta',
  'Chen','Wang','Li','Zhang','Liu','Kim','Park','Lee','Choi','Yang',
  'Hernandez','Lopez','Martinez','Gonzalez','Perez','Sanchez','Ramirez','Reyes','Cruz','Morales',
  'Okafor','Mensah','Diallo','Nwosu','Abebe','Hassan','Ibrahim','Khalil','Osei','Adeyemi',
  'Kowalski','Muller','Schmidt','Weber','Fischer','Petrov','Novak','Kovac','Andersen','Berg',
];
const LOCS = [
  'Seattle, WA','Redmond, WA','Bellevue, WA','Kirkland, WA','Bothell, WA',
  'Renton, WA','Tacoma, WA','Issaquah, WA','Sammamish, WA','Shoreline, WA',
  'Spokane, WA','Federal Way, WA','Kenmore, WA','Marysville, WA','Auburn, WA',
  'Portland, OR','San Francisco, CA','Austin, TX','Denver, CO','Chicago, IL',
  'New York, NY','Boston, MA','Washington, DC','Atlanta, GA','Remote, US',
  'Los Angeles, CA','Dallas, TX','Phoenix, AZ','Minneapolis, MN','Charlotte, NC',
];
const GENDERS = ['Male','Female','Male','Female','Male','Female','Male','Female','Male','Non-binary'];
const ETHNICITIES = [
  'White','Asian','Black','Hispanic','South Asian','East Asian',
  'Middle Eastern','White','Asian','Black','Hispanic','South Asian',
  'Mixed','Pacific Islander','East Asian','White','Black','Hispanic',
];

// ── Job-specific data pools ───────────────────────────────────────────────────
const CFG = {
  'job-001': {
    topSkills: [
      ['Azure','Kubernetes','C#','TypeScript','Distributed Systems','CI/CD','Docker','Microservices'],
      ['Azure','Go','Python','Terraform','Kubernetes','Service Mesh','gRPC','Observability'],
      ['C#','.NET','Azure DevOps','TypeScript','Cosmos DB','Event Hubs','ARM Templates','GitOps'],
      ['Python','Azure Functions','Azure ML','Kubernetes','Kafka','System Design','REST','IaC'],
      ['TypeScript','Node.js','Azure','Docker','SQL','Redis','CI/CD','OpenAPI'],
    ],
    reviewSkills: [
      ['Python','Django','REST APIs','PostgreSQL','Docker','Azure Fundamentals','Git'],
      ['Java','Spring Boot','AWS','MySQL','Microservices','Docker','Maven'],
      ['JavaScript','Node.js','MongoDB','Azure Functions','REST','Git','Express'],
      ['C#','ASP.NET','Azure SQL','Redis','Docker','REST APIs','LINQ'],
      ['Ruby on Rails','PostgreSQL','AWS','Docker','RSpec','CI/CD basics','Git'],
    ],
    longtailSkills: [
      ['JavaScript','React','CSS','HTML','Git','Node.js basics'],
      ['Python scripting','PowerShell','IT Support','Active Directory','Linux'],
      ['PHP','WordPress','MySQL','CSS','HTML','jQuery'],
      ['Excel','VBA','SQL basics','SharePoint','Reporting'],
      ['HTML','CSS','JavaScript','CMS tools','Basic Networking'],
    ],
    topCompanies: ['Google','Amazon Web Services','Meta','Microsoft','Netflix','Stripe','Apple','Uber','Airbnb','LinkedIn','Lyft','Cloudflare','HashiCorp','Datadog','MongoDB'],
    topTitles:    ['Staff Software Engineer','Senior SDE','Senior Backend Engineer','Senior Software Engineer','Senior Engineer'],
    reviewCompanies: ['Salesforce','Adobe','Dropbox','Twilio','Confluent','Databricks','Snowflake','HashiCorp','GitLab','Zendesk','HubSpot','Okta','PagerDuty','Auth0','Figma'],
    reviewTitles: ['Software Engineer II','Senior Engineer','Backend Engineer','SWE II','Platform Engineer'],
    longtailCompanies: ['Regional IT Firm','Digital Agency','City Government','Local Startup','University Department','Consulting Firm','Small ISV'],
    longtailTitles: ['Junior Developer','Web Developer','IT Support Specialist','Software Developer','Research Programmer'],
    topEdu:      ['M.S. Computer Science','B.S. Computer Science','Ph.D. Computer Science','B.E. Software Engineering','M.S. Software Engineering'],
    reviewEdu:   ['B.S. Computer Science','B.S. Information Technology','B.S. Computer Engineering','B.A. Mathematics','B.S. Systems Engineering'],
    longtailEdu: ['B.A. Business Information Systems','A.A. Computer Science','B.S. IT Management','Coding Bootcamp Graduate','B.A. Information Science'],
    topSchools:      ['Stanford University','MIT','UC Berkeley','Carnegie Mellon University','University of Washington','Georgia Tech','Cornell University','UT Austin','Caltech','UIUC'],
    reviewSchools:   ['University of Washington','Arizona State University','Penn State','Ohio State University','Purdue University','University of Michigan','UCLA','UCSB','Northeastern University','Drexel University'],
    longtailSchools: ['Arizona State University','Eastern Washington University','Community College','DeVry University','Western Governors University','Strayer University'],
    topCerts:      [['Azure Solutions Architect Expert (AZ-305)','CKA'],['Azure Developer Associate (AZ-204)','Azure DevOps Expert (AZ-400)'],['Azure Solutions Architect Expert','CKAD'],['Google Cloud Professional Architect','CKA'],['AWS Solutions Architect Professional','Azure Administrator (AZ-104)']],
    reviewCerts:   [['Azure Developer Associate (AZ-204)'],['Azure Fundamentals (AZ-900)','AWS Cloud Practitioner'],['Azure Administrator (AZ-104)'],['Docker Certified Associate'],['HashiCorp Certified Terraform Associate']],
    longtailCerts: [[],['CompTIA A+'],['AWS Cloud Practitioner'],['Azure Fundamentals (AZ-900)'],[],],
    domain: 'cloud engineering',
  },
  'job-002': {
    topSkills: [
      ['Product Strategy','Roadmapping','A/B Testing','SQL','Data Analysis','Agile','OKRs','User Research'],
      ['Product Vision','Stakeholder Management','Enterprise SaaS','Analytics','Go-to-Market','PRDs','Lean'],
      ['Roadmapping','Metrics','KPI Definition','Product Discovery','Sprint Planning','UX Research','SQL'],
      ['B2B Product Management','Customer Development','Competitive Analysis','Data-Driven Decisions','Figma'],
      ['SaaS Product Strategy','Feature Prioritization','NPS/CSAT','Growth Metrics','Experimentation'],
    ],
    reviewSkills: [
      ['Product Management','Jira','Confluence','User Stories','Agile','Data Analysis'],
      ['Business Analysis','Requirements','Stakeholder Reviews','Process Mapping','Excel'],
      ['Project Management','Roadmapping','Sprint Planning','Wireframes','A/B Testing basics'],
      ['Marketing','Competitive Analysis','Customer Research','Presentations','PowerPoint'],
      ['Growth','Analytics','Tableau','SQL basics','User Testing','OKRs'],
    ],
    longtailSkills: [
      ['Business Administration','Excel','PowerPoint','Project Coordination'],
      ['Marketing Coordination','Social Media','Content Management','Basic Analytics'],
      ['Account Management','CRM','Client Relations','Pipeline Management'],
      ['Program Coordination','Volunteer Management','Event Planning','Budget Tracking'],
      ['Administrative','Scheduling','Reporting','Document Management'],
    ],
    topCompanies: ['Figma','Atlassian','Slack','Notion','Zoom','Asana','HubSpot','Salesforce','Google','Adobe','ServiceNow','Shopify','Stripe','Intercom','Monday.com'],
    topTitles:    ['Senior Product Manager','Group PM','Director of Product','Principal PM','Lead Product Manager'],
    reviewCompanies: ['Series C SaaS Startup','Digital Consulting Firm','E-commerce Platform','Media Company','InsurTech Startup','FinTech Company','HealthTech Startup','EdTech Platform','Travel Company','B2B Software Company'],
    reviewTitles: ['Product Manager','Associate PM','Product Lead','Product Owner','Junior PM'],
    longtailCompanies: ['Retail Chain','Non-Profit Organization','Advertising Agency','Regional Bank','Publishing Company'],
    longtailTitles: ['Business Analyst','Program Coordinator','Account Manager','Marketing Analyst'],
    topEdu:      ['MBA','B.S. Computer Science','M.S. Human Computer Interaction','M.B.A.','B.S. Engineering + MBA'],
    reviewEdu:   ['B.A. Business Administration','B.S. Marketing','B.A. Communication','B.S. Engineering Management','B.S. Industrial Engineering'],
    longtailEdu: ['B.A. English','B.S. General Business','A.A. Marketing','B.A. Sociology','B.A. Political Science'],
    topSchools:      ['Harvard Business School','Wharton','Stanford GSB','MIT Sloan','Northwestern Kellogg','Columbia Business School','UC Berkeley Haas','Dartmouth Tuck','Duke Fuqua','Yale SOM'],
    reviewSchools:   ['University of Washington','Penn State','Ohio State University','University of Minnesota','Arizona State University','Purdue University','Miami University','University of Denver','Gonzaga University','Seattle University'],
    longtailSchools: ['Community College','University of Phoenix','Strayer University','Western Governors University','Local State University'],
    topCerts:      [['CSPO (Certified Scrum Product Owner)','Google Analytics Certified'],['AIPMM Certified Product Manager','SQL for Data Analysis'],['Pragmatic Marketing Certified','CSPO'],['AWS Cloud Practitioner','Google Analytics'],['PSPO (Professional Scrum Product Owner)']],
    reviewCerts:   [['CSPO'],['Google Analytics'],['PMP'],['HubSpot Product Marketing Certified'],['Pragmatic Marketing Level I']],
    longtailCerts: [[],['PMP In Progress'],['CAPM'],['Coursera PM Certificate'],[]],
    domain: 'product management',
  },
  'job-003': {
    topSkills: [
      ['Python','PyTorch','Deep Learning','NLP','LLMs','RLHF','Transformers','Research'],
      ['Python','TensorFlow','Machine Learning','Statistics','MLOps','Spark','Azure ML','Data Science'],
      ['NLP','Generative AI','Fine-tuning LLMs','Python','Hugging Face','CUDA','Distributed Training'],
      ['Python','ML Research','PyTorch','Computer Vision','Optimization','Linear Algebra','Statistics'],
      ['Data Science','Python','R','Causal Inference','Experimentation','ML Systems','Feature Engineering'],
    ],
    reviewSkills: [
      ['Python','Scikit-learn','Pandas','SQL','Tableau','Machine Learning basics'],
      ['R','Statistics','Regression Analysis','Data Visualization','Hypothesis Testing'],
      ['Python','TensorFlow','Keras','Data Engineering','Spark','SQL'],
      ['Matlab','Signal Processing','Machine Learning','Python','Statistics'],
      ['Python','XGBoost','Feature Engineering','SQL','Power BI','A/B Testing'],
    ],
    longtailSkills: [
      ['Python basics','Excel','SQL basics','Statistics','Data Analysis'],
      ['R basics','SPSS','Survey Analysis','Descriptive Statistics','Excel'],
      ['Excel','Data Visualization','Basic ML concepts','Python tutorials'],
      ['SQL','Tableau','Business Intelligence','Excel','Reporting'],
      ['SPSS','SAS','Survey Design','Data Cleaning','Statistical Reporting'],
    ],
    topCompanies: ['OpenAI','DeepMind','Google Brain','Meta AI Research','Anthropic','Stability AI','NVIDIA Research','Microsoft Research','Amazon Alexa AI','Apple ML','IBM Research','Allen Institute for AI'],
    topTitles:    ['Research Scientist','Principal Research Scientist','Senior Research Scientist','Research Engineer','Applied Scientist'],
    reviewCompanies: ['Data Science Consultancy','FinTech Analytics Team','Healthcare AI Startup','Retail ML Platform','Cloud ML Product Team','Autonomous Vehicles Company','E-commerce Analytics','Social Media Ads ML','Revenue Analytics Firm','B2B ML SaaS'],
    reviewTitles: ['Data Scientist','Senior Data Scientist','ML Engineer','Applied Scientist II','Data Scientist II'],
    longtailCompanies: ['University Research Lab','Local Analytics Firm','Marketing Analytics Agency','Small Data Services Company'],
    longtailTitles: ['Graduate Researcher','Junior Data Scientist','Data Analyst','BI Developer'],
    topEdu:      ['Ph.D. Machine Learning','Ph.D. Statistics','Ph.D. Computer Science','Ph.D. Computational Linguistics','M.S. Machine Learning (Top-5 Program)'],
    reviewEdu:   ['M.S. Data Science','M.S. Computer Science','M.S. Statistics','M.S. Applied Mathematics','M.S. Artificial Intelligence'],
    longtailEdu: ['B.S. Computer Science','B.S. Statistics','B.A. Mathematics','B.S. Data Science','Online ML Certificate'],
    topSchools:      ['MIT','Stanford University','Carnegie Mellon University','UC Berkeley','Oxford University','ETH Zurich','Princeton University','University of Toronto','Cambridge University','Caltech'],
    reviewSchools:   ['University of Washington','Georgia Tech','NYU Courant','Columbia University','University of Michigan','UT Austin','UCLA','UCSD','Boston University','Northeastern University'],
    longtailSchools: ['Arizona State University','Penn State University','Western Governors University','University of Phoenix','Online Bootcamp','Community College'],
    topCerts:      [['NeurIPS 2024 (Published)','ICML 2023 (Published)'],['ICLR 2024 (Published)','ACL 2023 (Published)'],['Azure AI Engineer Associate (AI-102)','NeurIPS 2022 Workshop'],['Google Cloud Professional ML Engineer','IEEE Senior Member'],['ICLR 2025 (Oral Paper)','ACL 2024 (Published)']],
    reviewCerts:   [['Azure Data Scientist Associate (DP-100)'],['Google Professional ML Engineer'],['Deep Learning Specialization (Coursera)'],['AWS Machine Learning Specialty'],['Databricks ML Professional']],
    longtailCerts: [[],['Coursera ML Certificate'],['Fast.ai Practical Deep Learning'],['AWS Cloud Practitioner'],[]],
    domain: 'machine learning research',
  },
};

// Generic config for custom/unknown job IDs
const GENERIC_CFG = {
  topSkills: [
    ['Leadership','Strategic Planning','Communication','Analytics','Stakeholder Management','Execution'],
    ['Technical Expertise','Problem Solving','Data Analysis','Cross-functional Collaboration','OKRs'],
    ['Domain Expertise','Strategic Thinking','Mentoring','Presentation','Critical Thinking','Research'],
    ['Subject Matter Expertise','Innovation','Roadmapping','Agile','Documentation','API Design'],
    ['Team Leadership','Project Management','Budgeting','Vendor Management','Process Improvement'],
  ],
  reviewSkills: [
    ['Communication','Microsoft Office','Project Coordination','Reporting','Team Collaboration'],
    ['Research','Documentation','Requirements Analysis','Presentations','Process Improvement'],
    ['Data Interpretation','Stakeholder Communication','Scheduling','Budget Tracking','Excel'],
    ['Jira','Confluence','Agile basics','User Stories','Sprint Planning','Scrum'],
    ['SQL basics','Data Analysis','Business Requirements','Tableau','Documentation'],
  ],
  longtailSkills: [
    ['Microsoft Office','Email','Basic Research','Administrative Support','Filing'],
    ['Customer Service','Communication','Scheduling','Data Entry','Reporting'],
    ['Basic IT Skills','Documentation','Process Following','Teamwork','Email'],
    ['Calendar Management','Meeting Facilitation','Note Taking','Administrative'],
    ['Basic Analysis','Excel beginner','Writing','Customer Support','Receptionist'],
  ],
  topCompanies: ['Microsoft','Google','Amazon','Apple','Meta','IBM','Oracle','SAP','Salesforce','Adobe'],
  topTitles:    ['Senior Professional','Principal Specialist','Lead Expert','Senior Specialist','Principal Lead'],
  reviewCompanies: ['Mid-size Technology Company','Consulting Firm','SaaS Startup','Regional Enterprise','Industry Leader'],
  reviewTitles: ['Specialist','Professional','Senior Analyst','Coordinator II','Associate Lead'],
  longtailCompanies: ['Local Business','Small Agency','Non-Profit Organization','Government Agency','School'],
  longtailTitles: ['Junior Analyst','Assistant','Entry Level Professional','Coordinator','Support Specialist'],
  topEdu:      ['M.S. in Relevant Field','MBA','Ph.D. in Related Discipline','B.S. (Top University)','M.Eng.'],
  reviewEdu:   ['B.S. in Related Field','B.A. in Relevant Discipline','M.S. in Progress','B.S. Business','B.A. Communications'],
  longtailEdu: ['B.A. General Studies','A.A. Associate Degree','Online Certificate Program','Bootcamp Graduate'],
  topSchools:      ['Stanford University','MIT','Harvard University','Carnegie Mellon University','UC Berkeley','University of Washington'],
  reviewSchools:   ['Penn State University','Arizona State University','University of Michigan','Ohio State University','Purdue University','Northeastern University'],
  longtailSchools: ['Community College','Western Governors University','University of Phoenix'],
  topCerts:      [[],[],[],[],[]],
  reviewCerts:   [[],[],[],[],[]],
  longtailCerts: [[],[],[],[],[]],
  domain: 'professional services',
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function p(arr, n) {
  const len = arr.length;
  return arr[((n % len) + len) % len];
}
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

// ── Core generator ────────────────────────────────────────────────────────────
function generateCandidatesForJob(jobId, count, overrideConfig) {
  const genCount = typeof count === 'number' ? count : 490;
  const config = overrideConfig || CFG[jobId] || GENERIC_CFG;

  const topCount      = Math.floor(genCount * 0.30);
  const reviewCount   = Math.floor(genCount * 0.50);
  const longtailCount = genCount - topCount - reviewCount;

  const result = [];

  function makeTier(tier, tierCount, offset) {
    for (let i = 0; i < tierCount; i++) {
      const g = offset + i;

      // Deterministic name
      const genderCode = g % 10;
      const gender = genderCode < 5 ? 'Male' : (genderCode === 9 ? 'Non-binary' : 'Female');
      const pool = gender !== 'Female' ? M : F;
      const firstName = p(pool, g * 3 + i * 2);
      const lastName  = p(LAST, g * 7 + i * 3);
      const slug = `${firstName.toLowerCase().replace(/[^a-z]/g, '')}.${lastName.toLowerCase().replace(/[^a-z]/g, '')}`;

      // Score
      let totalScore;
      if (tier === 'top')    totalScore = clamp(86 + (i % 14), 86, 99);
      else if (tier === 'review') totalScore = clamp(60 + (i % 26), 60, 85);
      else                   totalScore = clamp(25 + (i % 35), 25, 59);

      // Category scores (slight variance around totalScore)
      const catScores = {
        coreSkills:          clamp(totalScore + ((i * 3)  % 9) - 4, 30, 100),
        experienceDepth:     clamp(totalScore + ((i * 5)  % 9) - 4, 30, 100),
        growthSignals:       clamp(totalScore + ((i * 7)  % 9) - 4, 30, 100),
        cultureContribution: clamp(totalScore + ((i * 11) % 9) - 4, 30, 100),
      };

      // Company & title
      const companies = tier === 'top' ? config.topCompanies : (tier === 'review' ? config.reviewCompanies : config.longtailCompanies);
      const titles    = tier === 'top' ? config.topTitles    : (tier === 'review' ? config.reviewTitles    : config.longtailTitles);
      const company   = p(companies, i);
      const jobTitle  = p(titles, i);
      const years     = tier === 'top' ? (5 + (i % 8)) : (tier === 'review' ? (2 + (i % 5)) : (1 + (i % 3)));

      // Skills
      const skillsArr = tier === 'top' ? config.topSkills : (tier === 'review' ? config.reviewSkills : config.longtailSkills);
      const skills    = p(skillsArr, i);

      // Education
      const degree  = p(tier === 'top' ? config.topEdu    : (tier === 'review' ? config.reviewEdu    : config.longtailEdu),    i);
      const school  = p(tier === 'top' ? config.topSchools : (tier === 'review' ? config.reviewSchools : config.longtailSchools), i);

      // Certifications
      const certs = p(tier === 'top' ? config.topCerts : (tier === 'review' ? config.reviewCerts : config.longtailCerts), i);

      // Explanation
      const tierWord  = tier === 'top' ? 'strong'     : (tier === 'review' ? 'solid'      : 'developing');
      const alignWord = tier === 'top' ? 'closely'    : (tier === 'review' ? 'partially'  : 'to a limited degree');
      const recWord   = tier === 'top' ? 'Recommended for immediate consideration.' : (tier === 'review' ? 'Worth reviewing against specific requirements.' : 'Would benefit from additional experience in core areas.');
      const explanation = `${firstName} ${lastName} brings ${years} year${years !== 1 ? 's' : ''} of ${tierWord} experience in ${config.domain} at ${company}. Their profile in ${skills.slice(0, 3).join(', ')} aligns ${alignWord} with the role requirements. ${recWord}`;

      result.push({
        id: `${jobId}-g${g}`,
        jobId,
        name: `${firstName} ${lastName}`,
        email: `${slug}${g}@email.com`,
        location: p(LOCS, g),
        demographics: { gender, ethnicity: p(ETHNICITIES, g) },
        workAuthorized: true,
        totalScore,
        tier,
        categoryScores: catScores,
        explanation,
        skills,
        experience: `${years} year${years !== 1 ? 's' : ''} — ${jobTitle} at ${company}`,
        education: `${degree}, ${school}`,
        certifications: certs,
        resumeData: null,
        decision: null,
        decisionReason: null,
        preScored: true,   // tells aiService to skip re-scoring via API
      });
    }
  }

  makeTier('top',      topCount,      0);
  makeTier('review',   reviewCount,   topCount);
  makeTier('longtail', longtailCount, topCount + reviewCount);

  return result;
}

/**
 * Generate candidates for a newly created custom job position.
 * Uses a generic skills pool since the custom job has no pre-configured data.
 */
function generateCandidatesForCustomJob(jobId, job, count) {
  const genCount = Math.min(500, Math.max(10, count || 50));
  return generateCandidatesForJob(jobId, genCount, GENERIC_CFG);
}

module.exports = { generateCandidatesForJob, generateCandidatesForCustomJob };
