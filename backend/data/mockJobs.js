const mockJobs = [
  {
    id: 'job-001',
    title: 'Senior Software Engineer',
    department: 'Azure Platform',
    team: 'Cloud Infrastructure',
    location: 'Redmond, WA (Hybrid)',
    postedDate: '2026-02-10',
    closingDate: '2026-03-15',
    applicantCount: 500,
    status: 'active',
    seniority: 'Senior (L62–L64)',
    workAuth: 'US Authorized Only',
    description: `We are looking for a Senior Software Engineer to join the Azure Platform team. You will design, build, and operate large-scale distributed systems that power Microsoft Azure's core infrastructure, serving millions of customers worldwide.`,
    responsibilities: [
      'Design and implement scalable, high-availability cloud services',
      'Drive technical excellence through code reviews and architectural decisions',
      'Partner with PM and design to deliver end-to-end features',
      'Mentor junior engineers and contribute to team culture',
      'Participate in an on-call rotation to ensure service reliability'
    ],
    requirements: [
      '5+ years of software engineering experience',
      'Proficiency in C#, TypeScript, or Python',
      'Deep understanding of distributed systems and cloud architecture',
      'Experience with Kubernetes, Docker, and CI/CD pipelines',
      'Strong system design and problem-solving skills',
      'Azure or AWS experience preferred',
      'Work authorization: US Authorized'
    ],
    preferredQualifications: [
      'Azure certifications (AZ-204, AZ-305)',
      'Experience with large-scale microservices',
      'Published contributions to open-source projects',
      'Experience with observability tooling (Prometheus, Grafana)'
    ],
    extractedSkills: ['C#', 'TypeScript', 'Python', 'Azure', 'Kubernetes', 'Docker', 'CI/CD', 'Distributed Systems', 'System Design', 'Microservices'],
    senioritySignals: ['5+ years experience', 'Senior-level (L62–L64)', 'Architecture decisions', 'Mentoring'],
    rolePriorities: ['Cloud infrastructure expertise', 'Distributed systems', 'Production reliability', 'Team leadership']
  },
  {
    id: 'job-002',
    title: 'Product Manager',
    department: 'Microsoft 365',
    team: 'Productivity & Collaboration',
    location: 'Seattle, WA (Hybrid)',
    postedDate: '2026-02-14',
    closingDate: '2026-03-20',
    applicantCount: 500,
    status: 'active',
    seniority: 'Senior PM (L61–L63)',
    workAuth: 'US + Canada Authorized',
    description: `Join the Microsoft 365 team as a Senior Product Manager and shape the future of productivity software used by over 300 million people. You will own a product area end-to-end, driving vision, strategy, and execution in collaboration with engineering, design, and data science teams.`,
    responsibilities: [
      'Define product vision, strategy and roadmap for assigned feature areas',
      'Collaborate with engineering, design, and research teams',
      'Define and track KPIs; use data to drive decisions',
      'Engage with enterprise customers to gather feedback and validate hypotheses',
      'Write high-quality product specifications and user stories'
    ],
    requirements: [
      '4+ years of product management experience',
      'Experience with productivity or collaboration software',
      'Strong analytical and data analysis skills',
      'Excellent written and verbal communication',
      'Ability to influence without authority',
      'Work authorization: US or Canada Authorized'
    ],
    preferredQualifications: [
      'MBA or equivalent advanced degree',
      'Experience with agile development methodologies',
      'Background in UX research or design thinking',
      'Enterprise SaaS product experience'
    ],
    extractedSkills: ['Product Strategy', 'Roadmapping', 'Data Analysis', 'Agile', 'UX Research', 'Stakeholder Management', 'A/B Testing', 'KPI Definition', 'User Stories', 'Enterprise SaaS'],
    senioritySignals: ['4+ years PM experience', 'Senior PM (L61–L63)', 'Product ownership', 'Cross-functional leadership'],
    rolePriorities: ['Product vision & strategy', 'Data-driven decision making', 'Customer empathy', 'Cross-functional collaboration']
  },
  {
    id: 'job-003',
    title: 'Principal Data Scientist',
    department: 'AI Research',
    team: 'Applied AI & Machine Learning',
    location: 'Redmond, WA / Remote',
    postedDate: '2026-02-18',
    closingDate: '2026-03-25',
    applicantCount: 500,
    status: 'active',
    seniority: 'Principal (L65–L67)',
    workAuth: 'All Authorized',
    description: `The Applied AI & Machine Learning team is seeking a Principal Data Scientist to lead research and development of next-generation AI models. You will tackle ambitious ML problems, publish research, and directly influence Microsoft's AI product strategy across multiple product lines.`,
    responsibilities: [
      'Lead end-to-end ML research projects from conception to deployment',
      'Design novel ML architectures for production AI features',
      'Mentor senior data scientists and drive technical culture',
      'Collaborate with product and engineering teams to productionize models',
      'Publish research results at top-tier conferences and journals'
    ],
    requirements: [
      'PhD in Machine Learning, Statistics, or related field OR 8+ years industry experience',
      'Deep expertise in Python, PyTorch or TensorFlow',
      'Experience with NLP, LLMs, or generative AI',
      'Track record of published research or production ML systems at scale',
      'Strong mathematical foundations (linear algebra, probability, optimization)',
      'Work authorization: All'
    ],
    preferredQualifications: [
      'Publications at NeurIPS, ICML, ICLR, ACL, or equivalent',
      'Experience with RLHF, fine-tuning large language models',
      'Experience with Azure ML or similar cloud ML platforms',
      'Leadership of cross-functional AI research programs'
    ],
    extractedSkills: ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'LLMs', 'Machine Learning', 'Deep Learning', 'Statistics', 'Research', 'Azure ML', 'RLHF', 'Generative AI'],
    senioritySignals: ['PhD or 8+ years', 'Principal level (L65+)', 'Published research', 'Program leadership'],
    rolePriorities: ['ML research excellence', 'LLM/NLP expertise', 'Production AI systems', 'Technical leadership']
  }
];

module.exports = mockJobs;
