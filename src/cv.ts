// CV content shared by the home page and the career page.
// Public wording only: no phone number, no private applications, no unapproved documents.

export const profile =
  'Senior education leader with nearly 30 years in schools and colleges, 12 of them on senior leadership teams. I lead AI, data, technology and communications at a sixth form college of around 4,000 students, and have advised on AI in education at national level. I put teaching first, build governance in from the start, and am hands-on enough to build and test what the college uses.';

type Item = { label: string; text: string; href?: string };
export type Role = {
  title: string;
  org: string;
  when: string;
  responsibilities?: string;
  impact: Item[];
};

export const roles: Role[] = [
  {
    title: 'Vice Principal (Digital & Communications)',
    org: 'BHASVIC (Brighton, Hove & Sussex Sixth Form College), Hove',
    when: 'Aug 2023 – present',
    responsibilities:
      'Senior leadership team member responsible for AI, data, technology, cyber security, campus technology, brand, communications and admissions. Reports to governors on digital, data and cyber assurance.',
    impact: [
      { label: 'Student AI tutors', text: 'Lead the technical work of the team behind 15 subject tutors, steering which tools it adopts to meet its goals. Each tutor is owned by a teacher and red-teamed before release. 1,362 students used one between June and November 2026.', href: '/projects/student-ai-tutors/' },
      { label: 'Staff AI capability', text: 'Designed and led AI training for all staff, with separate sessions for teaching, support and technical teams, and AI workshops for middle leaders across the S7 colleges.', href: '/projects/whole-staff-ai-training/' },
      { label: 'AI pedagogy', text: 'Co-lead, with Hills Road Sixth Form College, of a ten-week AI programme for teachers, piloted in three colleges, with University of Cambridge certification planned.', href: '/projects/cambridge-ai-pedagogy/' },
      { label: 'Policy and governance', text: 'Rewrote the college AI policy to cover agentic tools and completed data protection impact assessments for enterprise AI.', href: '/projects/ai-governance/' },
      { label: 'Data maturity', text: 'Set up named data ownership and a fortnightly Data Quality Team, and lead a data warehouse and dashboard programme. Jisc published a case study on the work in September 2026.', href: '/projects/college-data/' },
      { label: 'Cyber resilience', text: 'Rebuilt the incident response plan, with ten playbooks and ten tabletop exercises aligned to NCSC and Jisc guidance.', href: '/projects/ai-governance/' },
      { label: 'Admissions', text: 'Launched a staff AI agent for admissions interviews: 150 staff held over 300 conversations with it in two days. Lead relationships with about 30 partner schools.', href: '/projects/communications-admissions/' },
      { label: 'Communications', text: 'Redesigned the open evening and website, and produced 172 captioned teacher welcome videos for parents in five days using AI-assisted production.', href: '/projects/teacher-welcome-videos/' },
      { label: 'Campus and procurement', text: 'Delivered the main hall AV upgrade, an immersive learning space and CCTV replacement; led supplier reviews for service management, data protection and catering systems.' },
    ],
  },
  {
    title: 'Assistant Principal, IT & Innovation, and Sixth Form',
    org: 'The Sir Robert Woodard Academy, Lancing (11–18)',
    when: 'Sep 2014 – Aug 2023',
    responsibilities: 'IT and innovation, sixth form and post-16 provision, careers and employer links, marketing and communications. Also taught Digital Media.',
    impact: [
      { label: 'Infrastructure', text: 'Moved email to the cloud, then planned and managed a three-year IT and classroom technology programme, with most core work completed on schedule despite COVID-19.', href: '/projects/it-programme-srwa/' },
      { label: 'Remote learning', text: 'Led live online teaching from the first day of closure, built an engagement dashboard for leaders, and advised local schools and other Woodard academies on the approach.', href: '/projects/remote-learning-srwa/' },
      { label: 'Data', text: 'Built a live Power BI attendance and behaviour dashboard for heads of year.', href: '/projects/powerbi-srwa/' },
      { label: 'Careers and sixth form', text: 'Rebuilt careers provision with local employers, recognised with a Careers & Enterprise Company award in 2019. Created the W6 sixth form brand.', href: '/projects/careers-srwa/' },
    ],
  },
  {
    title: 'Coordinator of Business, Media & ICT',
    org: 'Harris Academy Bermondsey, London',
    when: 'Sep 2007 – Aug 2014',
    impact: [
      { label: 'Leadership', text: 'Also Subject Leader for Business Studies, Director of Academy Specialisms, Head of Vocational Education and BTEC Quality Nominee.' },
    ],
  },
  {
    title: 'Director of Vocational Education, Business & Media, and Deputy Sixth Form',
    org: 'John Kelly Girls’ Technology College, London',
    when: 'Sep 1997 – Jul 2006',
    impact: [
      { label: 'Entrepreneurship', text: 'UK Pilot Programme Lead and teacher trainer for the Network for Teaching Entrepreneurship, 2000–2005. Named UK Entrepreneurship Teacher of the Year, 2000.', href: '/projects/nfte/' },
    ],
  },
];

export const strengths = [
  { t: 'AI and digital strategy', d: 'Responsible AI adoption, policy, staff capability and teaching-led design.' },
  { t: 'Data and risk', d: 'Data governance, UK GDPR, cyber resilience and governor reporting.' },
  { t: 'Change and operations', d: 'Service redesign, procurement, supplier management and campus technology.' },
  { t: 'Hands-on technology', d: 'Copilot Studio, Claude Code and Claude skills, MCP servers, Power BI, Microsoft Fabric, Power Platform.' },
];

export const education = [
  'Bachelor of Education (Business Studies), University of Melbourne, 1992–1996',
  'Postgraduate Certificate of Education, 1996',
  'CDI Certificate in Careers Leadership, 2020',
  'Asana Project Management, 2021',
  'Certified Entrepreneurship Teacher, NFTE, 2005',
];

export const recognition = [
  'UK Entrepreneurship Teacher of the Year, Network for Teaching Entrepreneurship, 2000',
  'Careers Excellence Awards 2019: Excellence in Partnership Working, Careers & Enterprise Company',
  'Formal thanks from the UK Government’s Open Innovation Team for contributing to its research on generative AI, 2024',
];

export const references = [
  { when: 'Nov 2026', title: 'Jisc at the AoC annual conference 2026', where: 'Jisc events: lists my session, co-presented with Jisc’s data manager', href: 'https://www.jisc.ac.uk/events/jisc-at-the-aoc-annual-conference-2026' },
  { when: 'Sep 2026', title: 'From understanding to change: data transformation at BHASVIC', where: 'Jisc case study', href: 'https://www.jisc.ac.uk/case-studies/from-understanding-to-change-data-transformation-at-bhasvic' },
  { when: 'Sep 2026', title: 'AI in FE member stories: learning from real college experiences', where: 'Jisc National Centre for AI blog: my work building custom tutors in Copilot Studio', href: 'https://nationalcentreforai.jiscinvolve.org/wp/2026/09/14/ai-in-fe-member-stories-learning-from-real-college-experiences/' },
  { when: 'Jun 2026', title: 'AI in FE: responsible AI research skills and building academic AI agents', where: 'Jisc National Centre for AI blog: write-up of Build Your Own Donkey', href: 'https://nationalcentreforai.jiscinvolve.org/wp/2026/06/23/ai-in-fe-responsible-ai-research-skills-and-building-academic-ai-agents/' },
  { when: 'Jan 2026', title: 'Data Matters 2026 panel', where: 'LinkedIn post by Robin Ghurbhurun, Jisc’s UK managing director for FE and skills', href: 'https://lnkd.in/p/eXvApDBm' },
  { when: '2024–2026', title: 'Chief Operating Officers Panel: members', where: 'AI in Education charity: lists me as a panel member', href: 'https://www.ai-in-education.co.uk/panels/chief-operating-officers-coo-panel' },
];

export const talks = [
  { when: 'Dec 2026', title: 'If you don’t own your data, who will?', where: 'Real MIS Senior Leadership Conference', href: '/projects/real-mis-2026/' },
  { when: 'Nov 2026', title: 'If you don’t own your data, who will?', where: 'Association of Colleges annual conference, with Jisc', href: '/projects/aoc-conference-2026/' },
  { when: 'Jun 2026', title: 'Future Skills After AI (panel)', where: 'Silicon Brighton EVOLVE 26', href: '/projects/silicon-brighton-evolve-2026/' },
  { when: 'Jun 2026', title: 'Build Your Own Donkey: governed AI agents in a college', where: 'Jisc AI in FE community', href: '/projects/build-your-own-donkey/' },
  { when: 'Jan 2026', title: 'Redesigning data services in FE (panel)', where: 'Jisc Data Matters', href: '/projects/jisc-data-matters-2026/' },
  { when: 'Sep 2025', title: 'AI in Sixth Form: Insights for Higher Education', where: 'University of Brighton', href: '/projects/ai-in-sixth-form-he/' },
  { when: 'Jun 2025', title: 'From Curiosity to Capability: Why AI Fluency Matters', where: 'SFCA Conference', href: '/projects/sfca-conference-2025/' },
];

export const writing = [
  { when: '2026', title: 'From understanding to change: data transformation at BHASVIC', where: 'Jisc case study, with my comments', href: '/projects/jisc-case-study/' },
  { when: '2024', title: 'Governance and AI (sole author)', where: 'Sixth Form Colleges Association, Developments in AI', href: '/projects/sfca-governance-and-ai/' },
  { when: '2024', title: 'AI Impact on Pedagogy (co-author)', where: 'Sixth Form Colleges Association', href: '/projects/sfca-ai-impact-on-pedagogy/' },
];
