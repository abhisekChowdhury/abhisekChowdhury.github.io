import { type EducationInput, educationSchema } from './schema'

// Copied from the LinkedIn education page (profile_artifacts/linkedin-education.docx).
// Degrees only: the two high schools in that file are left off on purpose.
// Newest first. Logos go in public/education/logos, post images in public/education/media.
export const education: EducationInput[] = [
  {
    level: 'Graduate',
    program: 'Master of Science - MS, Information Systems',
    school: 'UW Foster School of Business',
    schoolUrl: 'https://www.linkedin.com/school/15104017/',
    logo: '/education/logos/uw-foster.png',
    dates: 'Jun 2025 - Jun 2026',
    coursework: [
      'Product Management',
      'Cloud Computing',
      'Advanced Database Systems and Data Warehouses (SQL)',
      'Information Security',
      'Business Decision Models (Microsoft Excel: Solver, TreePlan, Crystal Ball)',
      'AWS',
      'Information Technology Strategy',
      'Business Data Analysis (Python)',
      'Cyber Security Policy, Management, And Compliance',
      'Data Mining and Analytics (R)',
      'Advanced Business Data Mining (Python)',
      'Machine Learning AI (Python)',
      'Information Technology and Marketing (Python)',
    ],
    media: [
      {
        title: 'Dawg Dash 2025 - 10K Run',
        url: 'https://www.linkedin.com/in/abhisek-chowdhury/overlay/Education/1104966643/treasury/',
        image: '/education/media/dawg-dash-2025.png',
        alt: 'Dawg Dash 2025 - 10K Run',
      },
      {
        title:
          'Welcoming the MSIS Class of 2026! | UW Foster Master of Science in Information Systems (MSIS)',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7343015922732847104/',
        image: '/education/media/msis-class-of-2026.png',
        alt: 'MSIS Class of 2026 orientation',
      },
    ],
  },
  {
    level: 'Graduate',
    program: 'Postgraduate Degree, (Emerging Technologies) Computer and Information Systems',
    school: 'Douglas College',
    schoolUrl: 'https://www.linkedin.com/school/3784/',
    logo: '/education/logos/douglas.png',
    dates: '2019 - 2021',
    coursework: [
      'System Analysis and Design',
      'Advanced Networking',
      'Cloud Computing',
      'Advanced Topics in Web and Mobile development',
      'Database, Client-Server Systems',
      'UX Design',
      'Data Structures and Algorithms',
    ],
    media: [
      {
        title:
          "Abhisek Chowdhury's tech journey from Douglas to software developer | Douglas College",
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7344039325497442304/',
        image: '/education/media/douglas-tech-journey.png',
        alt: 'Douglas College post photo',
      },
    ],
  },
  {
    level: 'Undergraduate',
    program: 'Bachelor of Technology (B.Tech.), Computer Science and Technology',
    school: 'Indian Institute of Engineering Science and Technology (IIEST), Shibpur',
    schoolUrl: 'https://www.linkedin.com/school/18282907/',
    logo: '/education/logos/iiest.png',
    dates: '2014 - 2018',
    activities: 'Chatarsis - Photography Club, Skating Club',
  },
]

// Parsed entries, with defaults filled in, for the components to use.
export const educationEntries = education.map((entry) => educationSchema.parse(entry))
