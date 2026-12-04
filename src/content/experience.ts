import { type ExperienceInput, experienceSchema } from './schema'

// Copied from the LinkedIn experience page (profile_artifacts/linkedin-work-experience.docx).
// Newest first. Logos go in public/experience/logos, post images in public/experience/media.
export const experience: ExperienceInput[] = [
  {
    role: 'Research Assistant (Data Engineering)',
    company: 'UW Foster School of Business',
    companyUrl: 'https://www.linkedin.com/school/15104017/',
    logo: '/experience/logos/uw-foster.png',
    category: 'Data and Research',
    dates: 'Aug 2026 - Present',
    location: 'Seattle, Washington, United States',
    highlights: [
      'Developed and managed detailed project plans, milestones, and workback schedules, ensuring visibility into progress, dependencies, and risks across the initiative.',
      'Structured and validated large, multi-source datasets using Python and SQL, ensuring accuracy and consistency to support timely, data-driven decision-making.',
      'Built and maintained structured data repositories to support ongoing initiatives, improving accessibility and continuity of information across the team.',
      'Conducted exploratory and statistical analysis to surface trends and patterns, translating findings into structured recommendations for stakeholders.',
      'Partnered with project leadership and cross-functional team members to interpret findings and prepare clear, executive-ready summaries of progress and results.',
      'Documented workflows and methodologies into repeatable playbooks, ensuring consistency and enabling knowledge transfer across the team.',
      'Applied BI techniques, and AI-assisted tools such as Claude and GitHub Copilot, to accelerate data exploration and translate raw data into actionable insights for stakeholders.',
    ],
  },
  {
    role: 'Graduate Teaching Assistant',
    company: 'University of Washington',
    companyUrl: 'https://www.linkedin.com/school/2584/',
    logo: '/experience/logos/uw.png',
    category: 'Teaching',
    employmentType: 'Part-time',
    dates: 'Sep 2025 - Mar 2026',
    location: 'Seattle, Washington, United States',
    workMode: 'Hybrid',
    highlights: [
      {
        heading: 'Foster School of Business Course: MKTG 454 - Strategic Product Management',
        items: [
          'Evaluating and providing detailed feedback on assignments and exams for 80+ students across two sections.',
          'Managing grading records, participation tracking, and course materials using Canvas.',
          'Supporting course operations including lecture preparation, student coordination, and exam proctoring.',
        ],
      },
      {
        heading: "UW's Global Innovation Exchange Course: TECHIN 534 - Building Effective Teams",
        items: [
          'Evaluating and providing feedback on assignments and exams for a class of 72 students.',
          'Maintaining grading records, participation logs, and course materials on Canvas.',
          'Supporting the students with course administration, lecture preparation, and exam proctoring.',
        ],
      },
    ],
  },
  {
    role: 'Software Engineer 2/ Product Manager',
    company: 'LandSure Systems Ltd.',
    companyUrl: 'https://www.linkedin.com/company/2842970/',
    logo: '/experience/logos/landsure.png',
    category: 'Software Engineering',
    employmentType: 'Permanent Full-time',
    dates: 'Apr 2022 - Jun 2025',
    location: 'Vancouver, British Columbia, Canada',
    workMode: 'Hybrid',
    highlights: [
      'Built and maintained scalable, robust land title systems using Java, TypeScript, Angular, and Spring Boot, optimizing automation processes to eliminate redundancies and reduce page-load times by up to 90%',
      'Led technical design for user stories, utilizing Hibernate for data persistence, SQL for database interactions, and AWS (SQS for message handling, EC2 and Kubernetes for log management) to analyze system issues and improve performance',
      'Conducted unit testing and debugging with Junit and Mockito on 50+ code modules, ruling out issues early to ensure clean, operational code before merging into test environments',
      'Used Jira to communicate ticket progress with team members and stakeholders, and Confluence to document critical processes, enhancing team alignment and knowledge sharing',
      'Utilized GitLab for CI/CD to meet project targets and timelines, ensuring smooth deployments.',
      'Actively engaged in daily SCRUM meetings to coordinate work, address challenges, and meet sprint goals',
    ],
    media: [
      {
        title: 'Top Employer: LandSure Systems Ltd.',
        url: 'https://reviews.canadastop100.com/top-employer-landsure-systems',
        image: '/experience/media/landsure-top-employer.png',
        alt: 'Top Employer: LandSure Systems Ltd.',
      },
      {
        title: 'Vancouver Sun Run | LandSure Systems Ltd.',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7056670753143881728/',
        image: '/experience/media/landsure-sun-run.png',
        alt: 'LandSure team at the Vancouver Sun Run',
      },
      {
        title: 'Sprout, our first Hackathon | LandSure Systems Ltd.',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7270500189314936832/',
        image: '/experience/media/landsure-sprout-hackathon.png',
        alt: 'Sprout Hackathon at LandSure',
      },
      {
        title: 'LandSure - LTSA (my farewell post)',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7357194368232902656/',
        image: '/experience/media/landsure-farewell.png',
        alt: 'LandSure and LTSA team photo',
      },
    ],
  },
  {
    role: 'Software Developer',
    company: 'SkillFusion Academy',
    companyUrl: 'https://www.linkedin.com/company/19203428/',
    logo: '/experience/logos/skillfusion.png',
    category: 'Software Engineering',
    employmentType: 'Contract',
    dates: 'Sep 2021 - Mar 2022',
    location: 'Toronto, Ontario, Canada',
    workMode: 'Remote',
    highlights: [
      'Developed a Learning Management System using AWS (S3 for storage, EC2 for hosting) and MongoDB, ensuring 99.9% uptime and secure access across dev, test, and prod environments',
      'Built and optimized backend APIs with Spring Boot and Java, improving response times by 40%, and used Postman to test and validate over 50 endpoints before deployment',
      'Designed and implemented the front-end with Angular, TypeScript, and Bootstrap, enhancing usability and reducing user onboarding time by 50% through an intuitive interface',
    ],
  },
  {
    role: 'System Engineer',
    company: 'TBITS IT Specialists',
    companyUrl: 'https://www.linkedin.com/company/77920127/',
    logo: '/experience/logos/tbits.png',
    category: 'IT and Systems',
    employmentType: 'Contract Full-time',
    dates: 'Nov 2020 - Sep 2021',
    location: 'Vancouver, British Columbia, Canada',
    highlights: [
      'Maintained and optimized network infrastructure for 20+ clients, ensuring system security and availability by implementing regular updates, patches, and backups, resulting in a 25% reduction in downtime',
      'Monitored network performance and conducted troubleshooting to resolve issues swiftly using Zendesk, reducing ticket resolution time by 35% and ensuring seamless business operations',
    ],
  },
  {
    role: 'Account Executive',
    company: 'Ledcor',
    companyUrl: 'https://www.linkedin.com/company/30291/',
    logo: '/experience/logos/ledcor.png',
    category: 'Sales',
    employmentType: 'Part-time',
    dates: 'Aug 2019 - May 2020',
    location: 'Greater Vancouver Metropolitan Area',
    highlights: [
      'Achieved team sales targets for Telus products across greater Vancouver, resulting in an 18% increase in monthly sales',
      'Fostered strong customer relationships by providing tailored solutions for phone, internet, and home security products',
    ],
  },
  {
    role: 'Software Developer',
    company: 'MFI Document Imaging & Technology Solutions',
    companyUrl: 'https://www.linkedin.com/company/10254767/',
    logo: '/experience/logos/mfi.png',
    category: 'Software Engineering',
    employmentType: 'Full-time',
    dates: 'Apr 2018 - Apr 2019',
    location: 'Kampala, Central Region, Uganda',
    highlights: [
      'Built a Water Information System using ASP.NET and C# to support 50+ districts in Uganda during the water crisis',
      'Improved system features through regular feedback, boosting functionality by 25% and user satisfaction by 40%',
    ],
  },
]

// This category's roles are listed first, and its filter button comes right after "All".
export const LEAD_CATEGORY = 'Software Engineering'

// Parsed entries, with defaults filled in, for the components to use.
// Lead-category roles first, then the rest. Each group keeps the newest-first order above.
export const experienceEntries = experience
  .map((entry) => experienceSchema.parse(entry))
  .sort((a, b) => Number(b.category === LEAD_CATEGORY) - Number(a.category === LEAD_CATEGORY))
