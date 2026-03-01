// ─────────────────────────────────────────────────────────────────────────────
// Mock Candidates  — 10 per job, diverse pool, pre-scored against approved rubric
// Score formula (weighted): CoreSkills×0.40 + ExperienceDepth×0.25 +
//                           GrowthSignals×0.20 + CultureContrib×0.15
// Tiers: Top >85  |  Review 60–85  |  LongTail <60
// ─────────────────────────────────────────────────────────────────────────────

const mockCandidates = [

  // ══════════════════════════════════════════════════════════════════
  //  JOB-001 — Senior Software Engineer, Azure Platform
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'cand-001', jobId: 'job-001',
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    location: 'Seattle, WA',
    demographics: { gender: 'Female', ethnicity: 'Asian' },
    workAuthorized: true,
    totalScore: 92,
    tier: 'top',
    categoryScores: { coreSkills: 95, experienceDepth: 90, growthSignals: 92, cultureContribution: 88 },
    explanation: 'Sarah demonstrates exceptional proficiency across all core Azure services with 8 years of progressive cloud engineering experience at Google and Amazon. Her role as Tech Lead for a Kubernetes migration serving 200M users directly aligns with the distributed systems requirements. Consistent promotions and active open-source contributions signal strong growth trajectory and cultural fit.',
    skills: ['Azure', 'Kubernetes', 'TypeScript', 'C#', 'Distributed Systems', 'CI/CD', 'Docker', 'System Design'],
    experience: '8 years — Senior/Lead roles at Google, Amazon',
    education: 'M.S. Computer Science, Stanford University',
    certifications: ['Azure Solutions Architect Expert (AZ-305)', 'CKA (Certified Kubernetes Administrator)'],
    resumeData: {
      summary: 'Senior Software Engineer with 8 years building large-scale distributed systems on Google Cloud and AWS. Led migrations of critical infrastructure serving 200M+ users. Passionate about reliability engineering and developer tooling.',
      experience: [
        { company: 'Google', title: 'Staff Software Engineer', period: '2021 – 2025', highlights: ['Led Kubernetes migration for GKE serving 200M users, reducing infra cost by 28%', 'Designed event-driven microservices architecture processing 5M events/sec', 'Mentored 4 junior engineers; drove bi-weekly architecture review sessions'] },
        { company: 'Amazon Web Services', title: 'Senior Software Engineer', period: '2017 – 2021', highlights: ['Built multi-region failover system with 99.999% SLA', 'Reduced CI/CD pipeline time from 45min to 8min via parallelisation', 'Authored internal Kubernetes best-practices guide adopted org-wide'] }
      ],
      education: [{ degree: 'M.S. Computer Science', school: 'Stanford University', year: '2016' }, { degree: 'B.S. Computer Science', school: 'UC Berkeley', year: '2014' }],
      certifications: ['Azure Solutions Architect Expert (AZ-305)', 'Certified Kubernetes Administrator (CKA)']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-002', jobId: 'job-001',
    name: 'Marcus Williams',
    email: 'm.williams@email.com',
    location: 'Redmond, WA',
    demographics: { gender: 'Male', ethnicity: 'Black' },
    workAuthorized: true,
    totalScore: 89,
    tier: 'top',
    categoryScores: { coreSkills: 91, experienceDepth: 88, growthSignals: 87, cultureContribution: 85 },
    explanation: 'Marcus brings 7 years of full-stack cloud engineering with deep Azure expertise gained at Microsoft and LinkedIn. His production experience managing services at 99.99% uptime and published Azure architecture patterns demonstrate both technical depth and thought leadership. Strong mentoring record and open-source activity indicate excellent culture contribution.',
    skills: ['Azure', 'C#', '.NET', 'TypeScript', 'Kubernetes', 'Docker', 'Azure DevOps', 'Microservices'],
    experience: '7 years — Senior roles at LinkedIn, Microsoft (contract)',
    education: 'B.S. Computer Science, Howard University',
    certifications: ['Azure Developer Associate (AZ-204)', 'Azure DevOps Engineer Expert (AZ-400)'],
    resumeData: {
      summary: 'Cloud-focused Full Stack Engineer deeply specialised in the Azure ecosystem. Built and operated mission-critical .NET microservices at LinkedIn. Committed to engineering excellence and inclusive team culture.',
      experience: [
        { company: 'LinkedIn', title: 'Senior Software Engineer', period: '2020 – 2025', highlights: ['Owned Azure-based notification platform delivering 1.2B messages/day at 99.99% uptime', 'Led migration from monolith to 14 microservices, cutting release cycle from 3 weeks to 2 days', 'Published 3 Azure architecture case studies on LinkedIn Engineering Blog'] },
        { company: 'Microsoft (Contractor)', title: 'Software Engineer II', period: '2018 – 2020', highlights: ['Contributed to Azure Monitor query engine, improving P99 latency by 35%', 'Developed automated regression testing framework reducing QA time by 60%'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'Howard University', year: '2018' }],
      certifications: ['Azure Developer Associate (AZ-204)', 'Azure DevOps Engineer Expert (AZ-400)']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-003', jobId: 'job-001',
    name: 'Priya Patel',
    email: 'priya.patel@email.com',
    location: 'Bellevue, WA',
    demographics: { gender: 'Female', ethnicity: 'South Asian' },
    workAuthorized: true,
    totalScore: 87,
    tier: 'top',
    categoryScores: { coreSkills: 88, experienceDepth: 92, growthSignals: 80, cultureContribution: 82 },
    explanation: 'Priya\'s 9-year track record as a cloud architect at Oracle and IBM demonstrates exceptional experience depth with enterprise-scale distributed systems. Her expertise in multi-cloud infrastructure and security architecture directly maps to Azure Platform requirements. While growth signals are slightly lower relative to peers, her overall technical mastery and customer impact place her firmly in the top tier.',
    skills: ['Cloud Architecture', 'Azure', 'AWS', 'Python', 'Kubernetes', 'System Design', 'Security', 'C#'],
    experience: '9 years — Cloud Architect at Oracle, IBM',
    education: 'M.S. Information Systems, Carnegie Mellon University',
    certifications: ['Azure Solutions Architect Expert', 'AWS Solutions Architect Professional', 'CISSP'],
    resumeData: {
      summary: 'Cloud Architect with 9 years designing enterprise-grade multi-cloud platforms. Deep expertise in secure, compliant infrastructure at Fortune 500 companies. Strong background in architectural governance and technical pre-sales.',
      experience: [
        { company: 'Oracle Cloud', title: 'Principal Cloud Architect', period: '2019 – 2025', highlights: ['Designed multi-region HA architecture for banking clients processing $50B in daily transactions', 'Led Azure migration for 3 enterprise customers (5000+ VMs) with zero critical incidents', 'Developed cloud security framework adopted as Oracle internal standard'] },
        { company: 'IBM', title: 'Senior Cloud Engineer', period: '2016 – 2019', highlights: ['Architected hybrid cloud solution for US government agency (FedRAMP compliant)', 'Built IaC library (Terraform + ARM templates) reducing provisioning time by 70%'] }
      ],
      education: [{ degree: 'M.S. Information Systems', school: 'Carnegie Mellon University', year: '2016' }],
      certifications: ['Azure Solutions Architect Expert (AZ-305)', 'AWS Solutions Architect Professional', 'CISSP']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-004', jobId: 'job-001',
    name: 'James Rodriguez',
    email: 'j.rodriguez@email.com',
    location: 'Kirkland, WA',
    demographics: { gender: 'Male', ethnicity: 'Hispanic' },
    workAuthorized: true,
    totalScore: 82,
    tier: 'review',
    categoryScores: { coreSkills: 85, experienceDepth: 80, growthSignals: 82, cultureContribution: 76 },
    explanation: 'James demonstrates solid backend engineering skills with 5 years of experience including strong Python and Node.js proficiency. His Azure exposure is primarily through Azure Functions and Cosmos DB, with limited Kubernetes production experience. Strong growth signals are evident from his recent promotion to Tech Lead. Additional hands-on experience with container orchestration would strengthen his candidacy.',
    skills: ['Python', 'Node.js', 'Azure Functions', 'Cosmos DB', 'REST APIs', 'TypeScript', 'Docker'],
    experience: '5 years — Backend Engineer at Salesforce, Twilio',
    education: 'B.S. Software Engineering, University of Washington',
    certifications: ['Azure Developer Associate (AZ-204)'],
    resumeData: {
      summary: 'Backend engineer specialising in serverless and API-first architectures. 5 years building cloud-native applications at Salesforce and Twilio. Recently promoted to Tech Lead overseeing a team of 4 engineers.',
      experience: [
        { company: 'Salesforce', title: 'Tech Lead / Senior Backend Engineer', period: '2022 – 2025', highlights: ['Led team of 4 engineers building Salesforce API gateway handling 100M requests/day', 'Migrated 12 Lambda functions to Azure Functions, improving cold-start time by 55%', 'Drove adoption of TypeScript across backend services team'] },
        { company: 'Twilio', title: 'Software Engineer', period: '2020 – 2022', highlights: ['Built SMS delivery pipeline processing 500K messages/hour', 'Contributed to Twilio open-source SDK (2.3K GitHub stars)'] }
      ],
      education: [{ degree: 'B.S. Software Engineering', school: 'University of Washington', year: '2020' }],
      certifications: ['Azure Developer Associate (AZ-204)']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-005', jobId: 'job-001',
    name: 'Emma Thompson',
    email: 'emma.thompson@email.com',
    location: 'Redmond, WA',
    demographics: { gender: 'Female', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 76,
    tier: 'review',
    categoryScores: { coreSkills: 78, experienceDepth: 72, growthSignals: 80, cultureContribution: 74 },
    explanation: 'Emma has strong DevOps and Kubernetes engineering skills with 4 years of experience at Databricks and Stripe. Her expertise skews toward infrastructure and CI/CD rather than application development, which partially maps to the role. Growth signals are encouraging — she has rapidly expanded her cloud architecture knowledge and recently earned her CKA certification. Core software engineering depth could be strengthened.',
    skills: ['Kubernetes', 'CI/CD', 'Terraform', 'Python', 'Helm', 'GitOps', 'Azure Pipelines', 'Docker'],
    experience: '4 years — DevOps/Platform Engineer at Databricks, Stripe',
    education: 'B.S. Computer Science, University of Michigan',
    certifications: ['Certified Kubernetes Administrator (CKA)', 'HashiCorp Certified: Terraform Associate'],
    resumeData: {
      summary: 'Platform & DevOps engineer focused on Kubernetes, GitOps, and developer experience. Built developer platforms serving thousands of internal engineers at Databricks. Passionate about reducing toil and enabling engineering velocity.',
      experience: [
        { company: 'Databricks', title: 'Senior Platform Engineer', period: '2023 – 2025', highlights: ['Designed internal developer platform (IDP) on Kubernetes used by 800+ engineers', 'Reduced mean time to deploy from 47 minutes to 6 minutes', 'Built self-service infrastructure portal reducing DevOps tickets by 65%'] },
        { company: 'Stripe', title: 'DevOps Engineer', period: '2021 – 2023', highlights: ['Maintained Kubernetes cluster fleet handling $640B in annual payment volume', 'Implemented GitOps workflow with ArgoCD across 40 microservices'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'University of Michigan', year: '2021' }],
      certifications: ['CKA', 'Terraform Associate']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-006', jobId: 'job-001',
    name: 'David Kim',
    email: 'd.kim@email.com',
    location: 'Seattle, WA',
    demographics: { gender: 'Male', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 71,
    tier: 'review',
    categoryScores: { coreSkills: 74, experienceDepth: 70, growthSignals: 68, cultureContribution: 72 },
    explanation: 'David brings 6 years of software development experience with a solid grounding in Java microservices and AWS. His cloud skills, while strong, are primarily AWS-centric with limited Azure production exposure. The transition from Java to the C#/.NET stack required for this role would take ramp-up time. His background in financial services demonstrates reliability and attention to detail.',
    skills: ['Java', 'Spring Boot', 'AWS', 'Microservices', 'PostgreSQL', 'Kafka', 'REST APIs', 'Docker'],
    experience: '6 years — Software Engineer at JPMorgan Chase, Fidelity',
    education: 'B.S. Computer Engineering, UCLA',
    certifications: ['AWS Solutions Architect Associate', 'Oracle Java SE 11 Developer'],
    resumeData: {
      summary: 'Experienced software engineer specialising in Java microservices and event-driven architectures in financial services. Strong background in building high-throughput, fault-tolerant systems with strict compliance requirements.',
      experience: [
        { company: 'JPMorgan Chase', title: 'Senior Software Engineer', period: '2021 – 2025', highlights: ['Built real-time fraud detection microservice processing 3M transactions/hour', 'Designed Kafka event streaming backbone for 22 downstream services', 'Led PCI-DSS compliance review for 5 critical payment services'] },
        { company: 'Fidelity Investments', title: 'Software Engineer', period: '2019 – 2021', highlights: ['Developed portfolio analytics REST API serving 1.4M retail investors', 'Migrated batch processing jobs to AWS Lambda, reducing costs by 40%'] }
      ],
      education: [{ degree: 'B.S. Computer Engineering', school: 'UCLA', year: '2019' }],
      certifications: ['AWS Solutions Architect Associate', 'Oracle Java SE 11 Developer']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-007', jobId: 'job-001',
    name: 'Aisha Johnson',
    email: 'aisha.j@email.com',
    location: 'Tacoma, WA',
    demographics: { gender: 'Female', ethnicity: 'Black' },
    workAuthorized: true,
    totalScore: 65,
    tier: 'review',
    categoryScores: { coreSkills: 68, experienceDepth: 62, growthSignals: 66, cultureContribution: 62 },
    explanation: 'Aisha demonstrates a solid backend engineering foundation with 4 years of experience at startups. Her Python and REST API skills are well-developed, and she shows genuine interest in cloud technologies with recent Azure certification coursework. Her experience is concentrated in smaller-scale environments, which means she would need support ramping up to the high-scale distributed systems context of this Azure Platform role.',
    skills: ['Python', 'Django', 'REST APIs', 'PostgreSQL', 'Redis', 'Azure Fundamentals', 'Docker', 'Git'],
    experience: '4 years — Backend Engineer at Series A/B startups',
    education: 'B.S. Computer Science, Spelman College',
    certifications: ['Azure Fundamentals (AZ-900)'],
    resumeData: {
      summary: 'Backend engineer with 4 years building data-intensive APIs at VC-backed startups. Strong Python skills and a passion for clean, testable code. Currently pursuing Azure Developer Associate certification.',
      experience: [
        { company: 'DataVault (Series B Startup)', title: 'Senior Backend Engineer', period: '2023 – 2025', highlights: ['Built Django REST API serving 250K daily active users', 'Implemented Redis caching layer reducing database load by 60%', 'Led backend chapter of 6 engineers, introduced PR template and review standards'] },
        { company: 'NexaHealth (Series A Startup)', title: 'Software Engineer', period: '2021 – 2023', highlights: ['Developed HIPAA-compliant data pipeline processing patient records', 'Containerised legacy Flask app with Docker, enabling cloud deployment'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'Spelman College', year: '2021' }],
      certifications: ['Azure Fundamentals (AZ-900)']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-008', jobId: 'job-001',
    name: 'Noah Martinez',
    email: 'n.martinez@email.com',
    location: 'Bothell, WA',
    demographics: { gender: 'Male', ethnicity: 'Hispanic' },
    workAuthorized: true,
    totalScore: 55,
    tier: 'longtail',
    categoryScores: { coreSkills: 58, experienceDepth: 50, growthSignals: 60, cultureContribution: 52 },
    explanation: 'Noah has 2 years of software development experience with exposure to cloud concepts but limited production cloud engineering background. His skills in web development and basic Python are foundational, but the role requires senior-level distributed systems expertise that is not yet evidenced. His growth signals are promising for a junior trajectory, but the seniority gap is significant for this L62–L64 role.',
    skills: ['JavaScript', 'React', 'Python', 'Node.js', 'MySQL', 'HTML/CSS', 'Git'],
    experience: '2 years — Junior Developer at small agency',
    education: 'B.S. Information Technology, Arizona State University',
    certifications: [],
    resumeData: {
      summary: 'Early-career software developer with 2 years of web development experience. Proficient in JavaScript/React and beginning to explore cloud technologies. Energetic, fast learner looking to transition into backend/cloud engineering.',
      experience: [
        { company: 'WebCraft Agency', title: 'Junior Full-Stack Developer', period: '2024 – 2025', highlights: ['Built client-facing web apps using React and Node.js', 'Deployed 3 applications to AWS Elastic Beanstalk', 'Participated in daily standups and sprint planning'] },
        { company: 'Freelance', title: 'Web Developer', period: '2023 – 2024', highlights: ['Developed 5 small business websites using HTML/CSS/JavaScript', 'Set up basic CI/CD with GitHub Actions'] }
      ],
      education: [{ degree: 'B.S. Information Technology', school: 'Arizona State University', year: '2023' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-009', jobId: 'job-001',
    name: 'Zoe Anderson',
    email: 'zoe.a@email.com',
    location: 'Renton, WA',
    demographics: { gender: 'Female', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 48,
    tier: 'longtail',
    categoryScores: { coreSkills: 50, experienceDepth: 45, growthSignals: 52, cultureContribution: 48 },
    explanation: 'Zoe has 3 years of web development experience with primary focus on frontend technologies. While her work at a digital agency demonstrates coding ability, the core skills required (distributed systems, Kubernetes, cloud services) are not represented in her background. The role demands senior-level cloud engineering depth that is not yet developed in her current experience profile.',
    skills: ['Vue.js', 'JavaScript', 'PHP', 'MySQL', 'CSS', 'WordPress', 'Git'],
    experience: '3 years — Frontend Developer at digital agency',
    education: 'A.A. Web Design, Seattle Central College',
    certifications: [],
    resumeData: {
      summary: 'Frontend developer with 3 years creating responsive web experiences for e-commerce and marketing clients. Strong visual design sensibility and client-facing communication skills. Looking to expand into full-stack development.',
      experience: [
        { company: 'Pixel Digital Agency', title: 'Frontend Developer', period: '2022 – 2025', highlights: ['Built Vue.js storefronts for 15 e-commerce clients', 'Improved Lighthouse performance scores from 45 to 82 on key client sites', 'Collaborated with designers to implement pixel-perfect UIs'] }
      ],
      education: [{ degree: 'A.A. Web Design', school: 'Seattle Central College', year: '2022' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-010', jobId: 'job-001',
    name: 'Liam Chen',
    email: 'l.chen@email.com',
    location: 'Olympia, WA',
    demographics: { gender: 'Male', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 42,
    tier: 'longtail',
    categoryScores: { coreSkills: 44, experienceDepth: 38, growthSignals: 46, cultureContribution: 40 },
    explanation: 'Liam has 2 years of IT support and basic scripting experience. While technically inclined with Python scripting skills, his background is primarily operational/support rather than engineering. The role requires strong software engineering foundations and cloud architecture expertise well beyond his current level. He would benefit from a junior engineering role to build the required foundations.',
    skills: ['Python (scripting)', 'PowerShell', 'IT Support', 'Active Directory', 'Basic Networking', 'Linux'],
    experience: '2 years — IT Support Specialist',
    education: 'B.A. Business Information Systems, Eastern Washington University',
    certifications: ['CompTIA A+'],
    resumeData: {
      summary: 'IT Support Specialist with 2 years of experience managing end-user computing and basic infrastructure. Self-taught Python programmer with passion for automation. Aspiring to transition into software engineering.',
      experience: [
        { company: 'Regional Healthcare Network', title: 'IT Support Specialist', period: '2023 – 2025', highlights: ['Supported 400 end users across Windows/Mac environments', 'Wrote PowerShell scripts automating 12 recurring IT tasks', 'Managed Active Directory user provisioning and access controls'] }
      ],
      education: [{ degree: 'B.A. Business Information Systems', school: 'Eastern Washington University', year: '2023' }],
      certifications: ['CompTIA A+']
    },
    decision: null, decisionReason: null
  },

  // ══════════════════════════════════════════════════════════════════
  //  JOB-002 — Product Manager, Microsoft 365
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'cand-011', jobId: 'job-002',
    name: 'Alexandra Park',
    email: 'a.park@email.com',
    location: 'Seattle, WA',
    demographics: { gender: 'Female', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 91,
    tier: 'top',
    categoryScores: { coreSkills: 94, experienceDepth: 90, growthSignals: 88, cultureContribution: 90 },
    explanation: 'Alexandra has 7 years of product management experience at Figma and Atlassian, with direct ownership of collaboration features used by tens of millions of users — precisely the domain of Microsoft 365. Her data-driven approach, evidenced by A/B testing frameworks and 35% DAU growth on her features, reflects the analytical depth required. Regular conference speaking and PM mentoring signal strong culture contribution.',
    skills: ['Product Strategy', 'Roadmapping', 'Data Analysis', 'A/B Testing', 'Agile', 'User Research', 'Stakeholder Management', 'OKRs'],
    experience: '7 years — Senior PM at Figma, Atlassian',
    education: 'MBA, Wharton School, University of Pennsylvania',
    certifications: [],
    resumeData: {
      summary: 'Senior Product Manager with 7 years building productivity and collaboration software at Figma and Atlassian. Shipped features to 80M+ users. Lean into data, user empathy, and cross-functional alignment to drive product decisions.',
      experience: [
        { company: 'Figma', title: 'Senior Product Manager, Collaboration', period: '2022 – 2025', highlights: ['Owned Figma real-time collaboration roadmap, growing DAU by 35%', 'Launched branching & version history feature — highest-rated Figma launch of 2024', 'Built and ran an A/B testing program contributing to 22% conversion improvement'] },
        { company: 'Atlassian', title: 'Product Manager, Confluence', period: '2018 – 2022', highlights: ['Defined Confluence Smart Templates feature reducing new page creation time by 40%', 'Led cross-functional team of 12 to ship 4 major features per quarter', 'Presented product vision at Atlassian Summit to 4,000 attendees'] }
      ],
      education: [{ degree: 'MBA', school: 'Wharton School, University of Pennsylvania', year: '2018' }, { degree: 'B.S. Economics', school: 'Cornell University', year: '2016' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-012', jobId: 'job-002',
    name: 'Jordan Lee',
    email: 'jordan.lee@email.com',
    location: 'Vancouver, BC, Canada',
    demographics: { gender: 'Non-Binary', ethnicity: 'Mixed' },
    workAuthorized: true,
    totalScore: 88,
    tier: 'top',
    categoryScores: { coreSkills: 90, experienceDepth: 85, growthSignals: 90, cultureContribution: 86 },
    explanation: 'Jordan brings 6 years of PM experience at Slack and Notion with a distinctive combination of deep UX research background and strong quantitative analysis skills. Their trajectory from UX researcher to Group PM demonstrates impressive, data-supported career growth. Leading Microsoft 365-adjacent integration programs at Slack directly prepares them for the competitive collaboration landscape this role operates in.',
    skills: ['Product Strategy', 'UX Research', 'Data Analysis', 'OKRs', 'Agile', 'SQL', 'User Interviews', 'Prioritisation'],
    experience: '6 years — Group PM at Slack, Product Lead at Notion',
    education: 'M.S. Human-Computer Interaction, Carnegie Mellon University',
    certifications: [],
    resumeData: {
      summary: 'Group PM with 6 years in collaboration software at Slack and Notion. Strong research-to-roadmap discipline and quantitative foundation. Driven by building products that genuinely reduce cognitive load for knowledge workers.',
      experience: [
        { company: 'Slack (Salesforce)', title: 'Group Product Manager', period: '2022 – 2025', highlights: ['Led Slack Integrations platform — grew third-party app installs by 42%', 'Managed product roadmap for Microsoft 365 connector suite (Teams, Outlook, SharePoint)', 'Built squad of 3 PMs; established quarterly roadmap review cadence'] },
        { company: 'Notion', title: 'Senior Product Manager', period: '2020 – 2022', highlights: ['Shipped Notion Databases 2.0 — most-upvoted product request at launch', 'Conducted 120+ user research sessions informing 2-year product vision'] }
      ],
      education: [{ degree: 'M.S. Human-Computer Interaction', school: 'Carnegie Mellon University', year: '2019' }, { degree: 'B.A. Cognitive Science', school: 'University of British Columbia', year: '2017' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-013', jobId: 'job-002',
    name: 'Michael O\'Brien',
    email: 'm.obrien@email.com',
    location: 'Redmond, WA',
    demographics: { gender: 'Male', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 85,
    tier: 'top',
    categoryScores: { coreSkills: 86, experienceDepth: 88, growthSignals: 80, cultureContribution: 82 },
    explanation: 'Michael has 8 years of enterprise SaaS PM experience at Salesforce and Adobe, with proven ability to manage complex product roadmaps for large customer bases. His strengths in enterprise-go-to-market and customer advisory programs map well to M365\'s enterprise motion. Growth signals are solid but show less rapid progression than comparable candidates, partially offset by strong depth of experience.',
    skills: ['Product Strategy', 'Enterprise SaaS', 'Go-to-Market', 'Data Analysis', 'Customer Advisory Boards', 'Agile', 'Roadmapping'],
    experience: '8 years — PM at Salesforce, Adobe',
    education: 'MBA, Kellogg School of Management; B.S. Business, USC',
    certifications: [],
    resumeData: {
      summary: 'Senior PM with 8 years in enterprise SaaS across Salesforce and Adobe. Proven track record of shipping complex B2B features and enabling go-to-market at scale. Customer-centric approach informed by 200+ enterprise conversations.',
      experience: [
        { company: 'Salesforce', title: 'Senior Product Manager, CRM Platform', period: '2020 – 2025', highlights: ['Owned CRM Einstein AI features roadmap for 100K enterprise customers', 'Led pricing and packaging redesign increasing ARPU by 18%', 'Managed Customer Advisory Board of 30 Fortune 500 companies'] },
        { company: 'Adobe', title: 'Product Manager, Creative Cloud', period: '2017 – 2020', highlights: ['Shipped Adobe Sign enterprise SSO integrations — top-requested feature for 3 years', 'Drove adoption from 12K to 85K enterprise seats in 18 months'] }
      ],
      education: [{ degree: 'MBA', school: 'Kellogg School of Management', year: '2017' }, { degree: 'B.S. Business Administration', school: 'USC', year: '2015' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-014', jobId: 'job-002',
    name: 'Sofia Hernandez',
    email: 's.hernandez@email.com',
    location: 'San Francisco, CA (willing to relocate)',
    demographics: { gender: 'Female', ethnicity: 'Hispanic' },
    workAuthorized: true,
    totalScore: 80,
    tier: 'review',
    categoryScores: { coreSkills: 82, experienceDepth: 76, growthSignals: 84, cultureContribution: 78 },
    explanation: 'Sofia demonstrates strong PM instincts and rapid career growth over 5 years at Dropbox and Box. Her consumer-to-enterprise pivot reflects strategic thinking and adaptability. Strong growth signals — promoted twice in 3 years — are complemented by active DEI and PM community work. Some gaps in large-scale enterprise SaaS experience relative to M365 requirements, but trajectory suggests she\'d close this quickly.',
    skills: ['Product Strategy', 'Consumer Products', 'Agile', 'User Research', 'Analytics', 'OKRs', 'B2B SaaS', 'Public Speaking'],
    experience: '5 years — PM at Dropbox, Box',
    education: 'B.S. Computer Science, UC San Diego',
    certifications: [],
    resumeData: {
      summary: 'Product Manager with 5 years spanning consumer and enterprise cloud storage. Known for fast iteration, data-backed decisions, and championing user empathy. Active speaker at ProductCon and Women in Product.',
      experience: [
        { company: 'Dropbox', title: 'Senior Product Manager, Growth', period: '2023 – 2025', highlights: ['Owned Dropbox Business onboarding — improved 30-day activation by 28%', 'Built experimentation roadmap running 35 concurrent A/B tests', 'Twice-named Top Performer Q3 and Q4 2024'] },
        { company: 'Box', title: 'Product Manager', period: '2020 – 2023', highlights: ['Shipped Box Sign integration with DocuSign — 40K enterprise users in 90 days', 'Led customer discovery program: 80 interviews across SMB and ENT segments'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'UC San Diego', year: '2020' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-015', jobId: 'job-002',
    name: 'Kevin Zhang',
    email: 'k.zhang@email.com',
    location: 'Toronto, Canada',
    demographics: { gender: 'Male', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 74,
    tier: 'review',
    categoryScores: { coreSkills: 75, experienceDepth: 72, growthSignals: 76, cultureContribution: 72 },
    explanation: 'Kevin brings 5 years of PM experience in FinTech and B2B SaaS. His analytical background (former data analyst) is a meaningful strength for data-driven product decisions. His PM experience is solid but skews toward smaller-scale products with less cross-functional complexity than M365 demands. The domain shift from financial products to productivity software would require onboarding time.',
    skills: ['Product Management', 'SQL', 'Data Analysis', 'FinTech', 'B2B SaaS', 'Agile', 'Customer Discovery'],
    experience: '5 years — PM at Shopify, Wave Financial',
    education: 'B.Comm. Finance, University of Toronto',
    certifications: ['Pragmatic Marketing Certified'],
    resumeData: {
      summary: 'Data-first Product Manager with FinTech background. Started career as a data analyst before transitioning to PM. Comfortable writing SQL queries, interpreting cohort analyses, and translating insights into product decisions.',
      experience: [
        { company: 'Shopify', title: 'Senior Product Manager, Payments', period: '2022 – 2025', highlights: ['Owned Shopify Payments checkout experience — improved conversion by 12%', 'Led internationalisation for 8 new markets, adapting payment flows for local compliance'] },
        { company: 'Wave Financial', title: 'Product Manager', period: '2020 – 2022', highlights: ['Built Wave Invoicing mobile app from 0 to 200K monthly active small businesses', 'Worked with 3-person engineering team in rapid 2-week sprint cycles'] }
      ],
      education: [{ degree: 'B.Comm. Finance', school: 'University of Toronto', year: '2020' }],
      certifications: ['Pragmatic Marketing Certified']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-016', jobId: 'job-002',
    name: 'Rachel Green',
    email: 'r.green@email.com',
    location: 'Portland, OR',
    demographics: { gender: 'Female', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 68,
    tier: 'review',
    categoryScores: { coreSkills: 70, experienceDepth: 65, growthSignals: 70, cultureContribution: 65 },
    explanation: 'Rachel has 4 years of PM experience primarily in consumer mobile applications. She shows flexibility moving across product domains but has limited exposure to enterprise software and the complex stakeholder ecosystems required at M365\'s scale. Her communication skills and customer research abilities are genuine strengths that could transfer well, but enterprise SaaS product depth would need significant development.',
    skills: ['Mobile Product Management', 'User Research', 'Agile', 'App Store Optimisation', 'Analytics', 'Wireframing'],
    experience: '4 years — PM at mobile gaming and consumer app companies',
    education: 'B.A. Psychology, Oregon State University',
    certifications: [],
    resumeData: {
      summary: 'Product Manager with 4 years in consumer mobile products. Background in psychology informs a deep focus on user motivation and behavior. Looking to expand from consumer to enterprise SaaS.',
      experience: [
        { company: 'Vibe (Mobile Gaming)', title: 'Product Manager', period: '2023 – 2025', highlights: ['Grew daily active user base from 800K to 2.1M over 18 months', 'Shipped live events feature increasing session length by 22%'] },
        { company: 'Foodie App', title: 'Associate Product Manager', period: '2021 – 2023', highlights: ['Launched restaurant discovery feature with 4.6 App Store rating', 'Managed roadmap for onboarding flow, improving D7 retention by 15%'] }
      ],
      education: [{ degree: 'B.A. Psychology', school: 'Oregon State University', year: '2021' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-017', jobId: 'job-002',
    name: 'Arjun Singh',
    email: 'arjun.singh@email.com',
    location: 'Calgary, Canada',
    demographics: { gender: 'Male', ethnicity: 'South Asian' },
    workAuthorized: true,
    totalScore: 62,
    tier: 'review',
    categoryScores: { coreSkills: 64, experienceDepth: 58, growthSignals: 66, cultureContribution: 60 },
    explanation: 'Arjun has 4 years of product experience that blends technical depth (former developer) with early PM responsibilities. His engineering background is a genuine asset for working with technical teams. However, his PM experience is still early-stage, primarily at startup scale, with limited evidence of managing complex, multi-stakeholder enterprise roadmaps. Full growth potential is evident but the seniority bar for this role requires more seasoned PM judgment.',
    skills: ['Product Management', 'Technical Background', 'SQL', 'Agile', 'Prototyping', 'Stakeholder Communication'],
    experience: '4 years (2 yrs eng + 2 yrs PM) — small startup',
    education: 'B.S. Computer Science, University of Calgary',
    certifications: [],
    resumeData: {
      summary: 'Technical PM with a software engineering background. Transitioned from engineering to PM 2 years ago. Comfortable deep-diving into technical architecture discussions and translating requirements bidirectionally.',
      experience: [
        { company: 'AgriTech Startup', title: 'Product Manager', period: '2023 – 2025', highlights: ['Owned crop analytics platform roadmap for 2,000 farm customers', 'Collaborated with 6-person engineering team in 1-week sprint cycles', 'Shipped 3 major features in first product ownership year'] },
        { company: 'Same AgriTech Startup', title: 'Software Engineer', period: '2021 – 2023', highlights: ['Built data ingestion pipeline for IoT sensor data from 10K+ field devices', 'Transitioned to PM role after proposing a customer-requested feature that drove 18% revenue growth'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'University of Calgary', year: '2021' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-018', jobId: 'job-002',
    name: 'Mia Washington',
    email: 'mia.wash@email.com',
    location: 'Chicago, IL',
    demographics: { gender: 'Female', ethnicity: 'Black' },
    workAuthorized: true,
    totalScore: 55,
    tier: 'longtail',
    categoryScores: { coreSkills: 56, experienceDepth: 52, growthSignals: 58, cultureContribution: 54 },
    explanation: 'Mia is an aspiring product manager currently in a hybrid marketing/operations role. She demonstrates initiative — self-studying product management and earning a PM certificate — but lacks direct PM experience and track record of shipping products. The role requires 4+ years PM experience with proven product ownership that is not yet represented in her background.',
    skills: ['Marketing', 'Market Research', 'Excel/Google Sheets', 'Communication', 'Project Coordination', 'Product Intuition'],
    experience: '4 years marketing & ops; 0 years formal PM',
    education: 'B.A. Communications, DePaul University',
    certifications: ['Product School Product Management Certificate'],
    resumeData: {
      summary: 'Marketing professional pivoting to product management. Earned Product School certificate and launched a personal side project (mobile task app with 800 downloads). Strong communicator with customer-facing experience.',
      experience: [
        { company: 'Retail Brand (Midwest)', title: 'Marketing & Operations Manager', period: '2022 – 2025', highlights: ['Managed launch calendar for 30+ seasonal campaigns', 'Analysed customer survey data to inform product assortment decisions', 'Partnered with digital team to redesign brand website — 21% bounce rate improvement'] },
        { company: 'Side Project', title: 'Founder/Product Owner', period: '2024 – Present', highlights: ['Designed and shipped personal productivity app (React Native) — 800 App Store downloads', 'Conducted 25 user interviews shaping v2 feature roadmap'] }
      ],
      education: [{ degree: 'B.A. Communications', school: 'DePaul University', year: '2021' }],
      certifications: ['Product School PM Certificate']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-019', jobId: 'job-002',
    name: 'Tyler Brooks',
    email: 't.brooks@email.com',
    location: 'Austin, TX',
    demographics: { gender: 'Male', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 50,
    tier: 'longtail',
    categoryScores: { coreSkills: 52, experienceDepth: 48, growthSignals: 52, cultureContribution: 48 },
    explanation: 'Tyler has 3 years of project management experience at a consulting firm, with periodic involvement in software product scoping. While he demonstrates strong organisational skills and client management, direct PM experience (owning a product backlog, writing specs, driving engineering teams) is absent. The role requires 4+ years of dedicated product management that is not evident in his profile.',
    skills: ['Project Management', 'Client Management', 'Presentations', 'Microsoft Office 365', 'Waterfall/Agile basics', 'Business Analysis'],
    experience: '3 years consulting project management',
    education: 'B.B.A. Management, University of Texas Austin',
    certifications: ['PMP (Project Management Professional)', 'CAPM'],
    resumeData: {
      summary: 'Project Manager from management consulting with exposure to software implementations. PMP certified. Seeking to transition into product management. Strong client communication and stakeholder management skills.',
      experience: [
        { company: 'Deloitte Digital', title: 'Project Manager / Business Analyst', period: '2022 – 2025', highlights: ['Managed ERP implementation project for mid-market retail client', 'Facilitated requirements workshops and created process flow diagrams', 'Coordinated between client stakeholders and offshore dev team of 15'] }
      ],
      education: [{ degree: 'B.B.A. Management', school: 'University of Texas Austin', year: '2022' }],
      certifications: ['PMP', 'CAPM']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-020', jobId: 'job-002',
    name: 'Hana Nakamura',
    email: 'hana.n@email.com',
    location: 'Tokyo, Japan (seeking US relocation)',
    demographics: { gender: 'Female', ethnicity: 'East Asian' },
    workAuthorized: false,
    totalScore: 45,
    tier: 'longtail',
    categoryScores: { coreSkills: 50, experienceDepth: 42, growthSignals: 48, cultureContribution: 40 },
    explanation: 'Hana brings valuable product experience from Japan\'s technology sector, but her work authorization status requires visa sponsorship that falls outside this role\'s eligibility criteria (US or Canada authorized required). Setting eligibility aside, she demonstrates solid foundational PM skills with growth potential. If work authorization is resolved, she would merit re-evaluation for future openings.',
    skills: ['Product Management', 'Japanese Market', 'Localisation', 'UX Research', 'Agile', 'Japanese/English bilingual'],
    experience: '4 years PM in Japan tech ecosystem',
    education: 'B.S. Engineering, Keio University, Tokyo',
    certifications: [],
    resumeData: {
      summary: 'Product Manager with 4 years at Japanese tech companies. Bilingual (Japanese/English). Experienced in consumer and B2B products. Seeking opportunity at a global technology company.',
      experience: [
        { company: 'Mercari (Japan)', title: 'Product Manager', period: '2022 – 2025', highlights: ['Owned seller dashboard for Japan marketplace — 3.5M active sellers', 'Led localisation team adapting product for Taiwan market launch', 'Drove 18% improvement in listing completion rate through UX iteration'] }
      ],
      education: [{ degree: 'B.S. Engineering', school: 'Keio University, Tokyo', year: '2021' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  // ══════════════════════════════════════════════════════════════════
  //  JOB-003 — Principal Data Scientist, AI Research
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'cand-021', jobId: 'job-003',
    name: 'Dr. Yuki Tanaka',
    email: 'yuki.tanaka@email.com',
    location: 'Redmond, WA',
    demographics: { gender: 'Female', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 94,
    tier: 'top',
    categoryScores: { coreSkills: 97, experienceDepth: 94, growthSignals: 90, cultureContribution: 93 },
    explanation: 'Dr. Tanaka is an exceptional candidate whose profile matches every dimension of this Principal Data Scientist role. Her NeurIPS and ICML publications on large language models and her production RLHF implementation at OpenAI demonstrate the precise intersection of research excellence and engineering impact sought. Founding and leading a 12-person AI research team underscores world-class technical leadership at the highest level.',
    skills: ['Python', 'PyTorch', 'NLP', 'LLMs', 'RLHF', 'Transformers', 'Research', 'Team Leadership', 'Azure ML', 'Generative AI'],
    experience: 'PhD + 5 years — Research Scientist/Lead at OpenAI, DeepMind',
    education: 'Ph.D. Machine Learning, MIT',
    certifications: [],
    resumeData: {
      summary: 'Principal Research Scientist specializing in large language models, RLHF, and alignment. 3 publications at NeurIPS/ICML with 1,200+ citations. Led 12-person AI research team at OpenAI. Passionate about building safe, generative AI systems at scale.',
      experience: [
        { company: 'OpenAI', title: 'Research Lead, Language Models', period: '2021 – 2025', highlights: ['Led 12-person team developing instruction fine-tuning and RLHF pipeline for GPT-4-class models', 'Authored 3 papers on alignment and safety (NeurIPS 2023, ICML 2024 — Best Paper Award)', 'Produced RLHF training framework now used across 5 OpenAI product lines'] },
        { company: 'Google DeepMind', title: 'Research Scientist', period: '2018 – 2021', highlights: ['Contributed to PaLM language model architecture research', 'Published multimodal understanding paper at ICLR 2021 (340 citations)'] }
      ],
      education: [{ degree: 'Ph.D. Machine Learning', school: 'MIT', year: '2018' }, { degree: 'B.S. Mathematics', school: 'Tokyo University', year: '2013' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-022', jobId: 'job-003',
    name: 'Dr. Andre Laurent',
    email: 'andre.l@email.com',
    location: 'New York, NY',
    demographics: { gender: 'Male', ethnicity: 'Black' },
    workAuthorized: true,
    totalScore: 90,
    tier: 'top',
    categoryScores: { coreSkills: 91, experienceDepth: 93, growthSignals: 86, cultureContribution: 88 },
    explanation: 'Dr. Laurent brings 9 years of combined PhD and industry ML research at Meta AI and academic institutions, with a strong publication record in NLP and vision-language models. His leadership of Meta\'s generative AI product research, coupled with extensive mentorship and DEI contributions, positions him as an exceptional technical leader. His experience depth is outstanding; growth signals are slightly tempered by recent lateral moves.',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision', 'Generative AI', 'Research Leadership', 'MLOps', 'Statistical Modeling'],
    experience: 'PhD + 5 years — Principal Research Scientist at Meta AI',
    education: 'Ph.D. Computer Science (ML), Stanford University',
    certifications: [],
    resumeData: {
      summary: 'Principal Research Scientist with 9 years in machine learning research. Focused on generative vision-language models at Meta AI. 8 peer-reviewed publications with 2,800+ citations. Dedicated mentor and DEI advocate in AI.',
      experience: [
        { company: 'Meta AI Research', title: 'Principal Research Scientist', period: '2020 – 2025', highlights: ['Led generative AI research team building foundation models for Meta\'s AR/VR platform', 'Published CM3Leon paper (ICML 2024) on efficient image generation — 520 citations', 'Mentored 8 research interns who received return offers; co-founded Meta\'s Black in AI ERG chapter'] },
        { company: 'Carnegie Mellon University', title: 'Postdoctoral Researcher', period: '2018 – 2020', highlights: ['Conducted research on low-resource NLP and multilingual models', 'Co-authored survey on transfer learning in NLP (2.1K citations)'] }
      ],
      education: [{ degree: 'Ph.D. Computer Science', school: 'Stanford University', year: '2018' }, { degree: 'M.S. Statistics', school: 'Yale University', year: '2013' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-023', jobId: 'job-003',
    name: 'Dr. Fatima Al-Hassan',
    email: 'f.alhassan@email.com',
    location: 'Cambridge, MA',
    demographics: { gender: 'Female', ethnicity: 'Middle Eastern' },
    workAuthorized: true,
    totalScore: 87,
    tier: 'top',
    categoryScores: { coreSkills: 88, experienceDepth: 87, growthSignals: 86, cultureContribution: 86 },
    explanation: 'Dr. Al-Hassan\'s profile combines strong research fundamentals (EMNLP, ACL publications) with industry-scale ML system experience at Amazon Alexa. Her expertise in safety, responsible AI, and bias mitigation in NLP systems is directly aligned with Microsoft\'s AI principles mandate. Her 8-year career trajectory shows steady leadership growth and impactful research. A compelling candidate for this Principal-level role.',
    skills: ['Python', 'PyTorch', 'NLP', 'Responsible AI', 'Bias Mitigation', 'LLMs', 'Research', 'Azure', 'Multi-task Learning'],
    experience: 'PhD + 4 yearsS — Senior Research Scientist at Amazon Alexa AI',
    education: 'Ph.D. Computational Linguistics, Johns Hopkins University',
    certifications: [],
    resumeData: {
      summary: 'Senior Research Scientist specializing in NLP, responsible AI, and bias mitigation. 6 publications at top venues (ACL, EMNLP, NAACL). Led safety and fairness evaluation framework for Alexa LLMs. Committed to building equitable AI systems.',
      experience: [
        { company: 'Amazon Alexa AI', title: 'Senior Research Scientist II', period: '2021 – 2025', highlights: ['Developed fairness evaluation suite for Alexa language models covering 40 bias dimensions', 'Led multilingual NLP research enabling Alexa in 8 new languages', 'Authored company-wide responsible AI model card standard now used across 200+ models'] },
        { company: 'Johns Hopkins University', title: 'PhD Researcher / Teaching Assistant', period: '2017 – 2021', highlights: ['Dissertation: Reducing Gendered Bias in Coreference Resolution Systems — EMNLP 2021 Best Paper nominee', 'Taught undergraduate NLP course to 120 students'] }
      ],
      education: [{ degree: 'Ph.D. Computational Linguistics', school: 'Johns Hopkins University', year: '2021' }, { degree: 'B.S. Computer Science', school: 'King Abdullah University of Science and Technology', year: '2016' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-024', jobId: 'job-003',
    name: 'James Park',
    email: 'james.park@email.com',
    location: 'San Jose, CA',
    demographics: { gender: 'Male', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 82,
    tier: 'review',
    categoryScores: { coreSkills: 84, experienceDepth: 80, growthSignals: 83, cultureContribution: 80 },
    explanation: 'James brings 8 years of industry ML experience at Apple and NVIDIA with production expertise in deep learning and model optimisation. His lack of a PhD is offset by strong engineering execution and a growing publication record. He demonstrates solid research capability but has primarily worked on applied ML rather than foundational research. His trajectory toward the Principal level is clear; the question is readiness for the research leadership scope.',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Deep Learning', 'Model Optimisation', 'MLOps', 'CUDA', 'Computer Vision', 'NLP'],
    experience: '8 years — Staff ML Engineer at Apple, NVIDIA',
    education: 'M.S. Electrical Engineering (ML focus), Georgia Tech',
    certifications: [],
    resumeData: {
      summary: 'Staff ML Engineer with 8 years building production deep learning systems. Specialised in model optimisation and inference efficiency. 2 workshop papers at NeurIPS. Led NVIDIA\'s ML inference platform team.',
      experience: [
        { company: 'Apple (Siri)', title: 'Staff ML Engineer', period: '2021 – 2025', highlights: ['Led on-device model compression research reducing Siri model size by 60% while maintaining accuracy', 'Deployed speech recognition models to 1.5B devices via Neural Engine optimisation', 'Co-authored Apple ML Research blog post on quantisation-aware training'] },
        { company: 'NVIDIA', title: 'Senior ML Engineer', period: '2017 – 2021', highlights: ['Built TensorRT inference optimisation pipeline achieving 4× speedup on transformer models', 'Published 2 workshop papers on efficient inference at NeurIPS 2019–2020'] }
      ],
      education: [{ degree: 'M.S. Electrical Engineering (ML)', school: 'Georgia Institute of Technology', year: '2016' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-025', jobId: 'job-003',
    name: 'Elena Vasquez',
    email: 'e.vasquez@email.com',
    location: 'Austin, TX',
    demographics: { gender: 'Female', ethnicity: 'Hispanic' },
    workAuthorized: true,
    totalScore: 77,
    tier: 'review',
    categoryScores: { coreSkills: 79, experienceDepth: 73, growthSignals: 80, cultureContribution: 76 },
    explanation: 'Elena is a strong ML practitioner with 6 years at Spotify and IBM Research, demonstrating solid NLP and recommender systems expertise. Her rapid growth from data scientist to ML research lead at Spotify in 3 years is notable. Her publication record is early-stage (1 arxiv preprint), which is the key gap relative to Principal-level expectations. Her production ML systems depth and leadership trajectory are genuine strengths.',
    skills: ['Python', 'PyTorch', 'NLP', 'Recommender Systems', 'Spark', 'A/B Testing', 'Feature Engineering', 'Research'],
    experience: '6 years — ML Research Lead at Spotify, Data Scientist at IBM Research',
    education: 'M.S. Statistics, UT Austin',
    certifications: [],
    resumeData: {
      summary: 'ML Research Lead with expertise in NLP and personalisation systems. Led ML team at Spotify delivering recommendation features to 600M users. Passionate about the intersection of research and product impact.',
      experience: [
        { company: 'Spotify', title: 'ML Research Lead, Personalisation', period: '2022 – 2025', highlights: ['Led team of 5 ML scientists building podcast recommendation NLP models used by 180M users', 'Improved podcast discovery CTR by 23% through transformer-based interest modelling', 'Presented research at Spotify R&D blog — 45K readers'] },
        { company: 'IBM Research', title: 'Research Data Scientist', period: '2019 – 2022', highlights: ['Contributed to IBM Debater project (argumentation AI)', 'Published arxiv preprint on argument quality grading with 62 citations'] }
      ],
      education: [{ degree: 'M.S. Statistics', school: 'University of Texas Austin', year: '2019' }, { degree: 'B.S. Applied Mathematics', school: 'UC Santa Barbara', year: '2017' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-026', jobId: 'job-003',
    name: 'Samuel Chen',
    email: 'samuel.chen@email.com',
    location: 'Redmond, WA',
    demographics: { gender: 'Male', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 70,
    tier: 'review',
    categoryScores: { coreSkills: 72, experienceDepth: 68, growthSignals: 72, cultureContribution: 68 },
    explanation: 'Samuel has 5 years of data science experience focused on applied ML for business intelligence at Microsoft and Accenture. His production ML skills are solid and his familiarity with the Azure ML platform is directly relevant. However, his work has primarily been in applied/BI-adjacent ML rather than research, and lacks the research publication depth or novel model development experience expected at the Principal Data Scientist level.',
    skills: ['Python', 'R', 'Azure ML', 'Scikit-learn', 'SQL', 'Power BI', 'Feature Engineering', 'Gradient Boosting'],
    experience: '5 years — Data Scientist at Microsoft, Accenture',
    education: 'M.S. Data Science, University of Washington',
    certifications: ['Microsoft Certified: Azure Data Scientist Associate (DP-100)'],
    resumeData: {
      summary: 'Applied Data Scientist with 5 years building ML models for business intelligence and forecasting. Strong Azure ML platform expertise. Currently at Microsoft Azure Data team working on customer churn prediction.',
      experience: [
        { company: 'Microsoft (Azure Data Team)', title: 'Senior Data Scientist', period: '2022 – 2025', highlights: ['Built Azure customer churn prediction model — 88% accuracy, $12M ARR impact', 'Led PoC for LLM-powered support ticket classification — 92% routing accuracy', 'Deployed 8 ML models to production using Azure ML and MLflow'] },
        { company: 'Accenture AI', title: 'Data Scientist', period: '2020 – 2022', highlights: ['Developed demand forecasting models for retail client (15% inventory reduction)', 'Created Power BI dashboard suite for 4 Fortune 500 clients'] }
      ],
      education: [{ degree: 'M.S. Data Science', school: 'University of Washington', year: '2020' }],
      certifications: ['Azure Data Scientist Associate (DP-100)']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-027', jobId: 'job-003',
    name: 'Grace Williams',
    email: 'grace.w@email.com',
    location: 'Atlanta, GA',
    demographics: { gender: 'Female', ethnicity: 'Black' },
    workAuthorized: true,
    totalScore: 64,
    tier: 'review',
    categoryScores: { coreSkills: 65, experienceDepth: 60, growthSignals: 70, cultureContribution: 62 },
    explanation: 'Grace is a strong data scientist with 4 years of experience and impressive growth signals — she built and led her company\'s first ML platform and demonstrably advanced the field via conference presentations. Her core ML research skills are developing well, but the role\'s Principal-level expectations around published research, LLM expertise, and technical leadership at scale are not yet matched. Her trajectory strongly suggests she will grow into this tier.',
    skills: ['Python', 'TensorFlow', 'Scikit-learn', 'NLP basics', 'SQL', 'Data Pipelines', 'AWS SageMaker', 'Experiment Tracking'],
    experience: '4 years — ML Engineer at Intuit, startup',
    education: 'B.S. Computer Science, Morehouse College (sister school: Spelman)',
    certifications: [],
    resumeData: {
      summary: 'ML Engineer with 4 years building data and ML systems in financial services and healthtech. Presented at PyData 2024. Passionate about AI for social good and expanding representation in AI research.',
      experience: [
        { company: 'Intuit', title: 'Senior ML Engineer', period: '2023 – 2025', highlights: ['Built Intuit\'s first ML feature store, enabling reuse across 12 models', 'Trained NLP model for automated tax document classification — 94% accuracy', 'Presented "Practical MLOps at Intuit" at PyData NYC 2024 (380 attendees)'] },
        { company: 'HealthTech Startup', title: 'Data Scientist', period: '2021 – 2023', highlights: ['Built patient no-show prediction model reducing missed appointments by 18%', 'Created end-to-end ML pipeline on AWS SageMaker from scratch'] }
      ],
      education: [{ degree: 'B.S. Computer Science', school: 'Clark Atlanta University', year: '2021' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-028', jobId: 'job-003',
    name: 'Robert Taylor',
    email: 'r.taylor@email.com',
    location: 'Dallas, TX',
    demographics: { gender: 'Male', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 52,
    tier: 'longtail',
    categoryScores: { coreSkills: 54, experienceDepth: 50, growthSignals: 54, cultureContribution: 50 },
    explanation: 'Robert has 5 years of data analytics experience with foundational Python and statistical modelling skills. His work is primarily descriptive analytics and BI rather than ML model development. The jump to Principal Data Scientist — requiring deep learning, LLMs, research publications, and technical leadership — represents a significant gap from his current profile. A Data Analyst or Junior Data Scientist role would be a better fit.',
    skills: ['SQL', 'Python (pandas, matplotlib)', 'Tableau', 'Excel', 'Statistical Analysis', 'Data Visualisation'],
    experience: '5 years — Senior Data Analyst at oil & gas company',
    education: 'B.S. Statistics, Texas A&M University',
    certifications: ['Tableau Desktop Certified'],
    resumeData: {
      summary: 'Senior Data Analyst with 5 years turning operational data into business insights for the energy sector. Strong SQL and Tableau skills. Beginning to learn Python machine learning libraries.',
      experience: [
        { company: 'ExxonMobil', title: 'Senior Data Analyst', period: '2021 – 2025', highlights: ['Built executive dashboards tracking KPIs across 12 global refineries', 'Developed predictive maintenance model in Python (scikit-learn) reducing downtime 8%', 'Analysed $2B procurement data to identify $45M cost saving opportunities'] }
      ],
      education: [{ degree: 'B.S. Statistics', school: 'Texas A&M University', year: '2020' }],
      certifications: ['Tableau Desktop Certified']
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-029', jobId: 'job-003',
    name: 'Mei Lin',
    email: 'mei.lin@email.com',
    location: 'Los Angeles, CA',
    demographics: { gender: 'Female', ethnicity: 'East Asian' },
    workAuthorized: true,
    totalScore: 47,
    tier: 'longtail',
    categoryScores: { coreSkills: 48, experienceDepth: 44, growthSignals: 50, cultureContribution: 46 },
    explanation: 'Mei is completing her PhD with a strong academic foundation in Bayesian statistics and a promising early publication record (1 workshop paper). While her research trajectory is positive, she lacks the production ML engineering experience, LLM expertise, and technical leadership expected of a Principal-level hire. A Researcher or Data Scientist II role would align better with her current experience level; she should be considered for those openings.',
    skills: ['Python', 'R', 'Bayesian Statistics', 'Stan', 'Research', 'Academic Writing', 'TensorFlow basics'],
    experience: 'ABD PhD candidate; 1 internship',
    education: 'Ph.D. candidate (ABD) Statistics, University of Southern California',
    certifications: [],
    resumeData: {
      summary: 'Final-year PhD candidate in Bayesian Statistics. Research focus on probabilistic graphical models for healthcare data. 1 workshop publication, thesis expected May 2026. Internship at Genentech in biostatistics.',
      experience: [
        { company: 'Genentech', title: 'Data Science Intern', period: 'Summer 2024', highlights: ['Built Bayesian hierarchical model for clinical trial dropout prediction', 'Presented findings to 30-person data science team — received return offer'] },
        { company: 'USC Statistics', title: 'PhD Researcher / Teaching Assistant', period: '2021 – Present', highlights: ['Dissertation: Robust Bayesian Methods for High-Dimensional Clinical Data', 'Published workshop paper at NeurIPS 2024 Bayesian Methods track'] }
      ],
      education: [{ degree: 'Ph.D. Statistics (ABD)', school: 'University of Southern California', year: 'Expected 2026' }, { degree: 'B.S. Mathematics', school: 'Peking University', year: '2021' }],
      certifications: []
    },
    decision: null, decisionReason: null
  },

  {
    id: 'cand-030', jobId: 'job-003',
    name: 'Daniel Cooper',
    email: 'd.cooper@email.com',
    location: 'Denver, CO',
    demographics: { gender: 'Male', ethnicity: 'White' },
    workAuthorized: true,
    totalScore: 38,
    tier: 'longtail',
    categoryScores: { coreSkills: 40, experienceDepth: 34, growthSignals: 42, cultureContribution: 36 },
    explanation: 'Daniel has a background in financial modelling with recent self-directed study in data science. While his quantitative foundation is useful, he has no professional ML experience, no Python ML library usage in production, and no research background. The Principal Data Scientist role represents a level requiring 8+ years of expert-level ML experience that is not present in his profile.',
    skills: ['Excel (advanced)', 'VBA', 'Financial Modelling', 'R (basic)', 'Python (Coursera level)', 'Business Analysis'],
    experience: '6 years financial analyst; career pivot in progress',
    education: 'B.S. Finance, University of Denver; Coursera ML Specialization',
    certifications: ['Coursera Machine Learning Specialization (Andrew Ng)', 'CFA Level 1'],
    resumeData: {
      summary: 'Financial Analyst pursuing career transition into data science. Completed Coursera Machine Learning Specialization and currently building first ML portfolio projects. Strong quantitative and analytical fundamentals from finance.',
      experience: [
        { company: 'Wells Fargo', title: 'Senior Financial Analyst', period: '2020 – 2025', highlights: ['Built complex DCF and M&A financial models in Excel', 'Automated reporting with VBA macros reducing weekly reporting time by 4 hours', 'Completed Coursera ML and Deep Learning Specializations while working full time'] }
      ],
      education: [{ degree: 'B.S. Finance', school: 'University of Denver', year: '2019' }],
      certifications: ['Coursera ML Specialization', 'CFA Level 1']
    },
    decision: null, decisionReason: null
  }

];

// ─────────────────────────────────────────────────────────────────────────────
// Extend pool to 500+ per job using the deterministic generator
// Generated candidates carry preScored:true so aiService skips API calls for them
// ─────────────────────────────────────────────────────────────────────────────
const { generateCandidatesForJob } = require('./candidateGenerator');
const generatedCandidates = [
  ...generateCandidatesForJob('job-001', 490),
  ...generateCandidatesForJob('job-002', 490),
  ...generateCandidatesForJob('job-003', 490),
];

module.exports = [...mockCandidates, ...generatedCandidates];
