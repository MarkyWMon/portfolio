// Every public figure, with its label, period and source, kept in one place.
export const facts = {
  tutorStudents: {
    value: '1,362',
    label: 'students used at least one AI tutor',
    period: '5 June to 30 November 2026',
    source: 'Copilot Studio usage report, 1 December 2026',
  },
  tutors: {
    value: '15',
    label: 'subject AI tutors, each with a teacher owner',
    period: 'December 2026',
    source: 'Copilot Studio agent list',
  },
  tutorStaff: {
    value: '79',
    label: 'staff used a tutor',
    period: '5 June to 30 November 2026',
    source: 'Copilot Studio usage report, 1 December 2026',
  },
  collegeSize: {
    value: '~4,000',
    label: 'students at BHASVIC, aged 16 to 19',
    period: '2026',
    source: 'College context',
  },
  admissionsAgent: {
    value: '300+',
    label: 'conversations with the admissions interviews agent, from 150 staff',
    period: 'Two interview days, December 2026',
    source: 'Copilot Studio conversation log',
  },
} as const;
