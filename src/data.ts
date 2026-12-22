export const sections = [
  { id: 'sector', label: 'National and sector work', intro: 'National and regional advisory roles and government work on AI.' },
  { id: 'work', label: 'Projects', intro: 'Projects I have led or built at BHASVIC.' },
  { id: 'training', label: 'Training', intro: 'AI training I design and deliver for staff, leaders and support staff.' },
  { id: 'speaking', label: 'Speaking', intro: 'Conference sessions and talks, with slides and recordings.' },
  { id: 'writing', label: 'Writing and coverage', intro: 'Published writing on AI in education, and coverage of our work.' },
  { id: 'earlier', label: 'Earlier work', intro: 'Projects from earlier roles, and work outside education.' },
] as const;

export const filters = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI and engineering' },
  { id: 'data', label: 'Data' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'education', label: 'Education' },
  { id: 'communications', label: 'Communications' },
  { id: 'sector', label: 'National' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'training', label: 'Training' },
  { id: 'writing', label: 'Writing' },
  { id: 'earlier', label: 'Earlier work' },
] as const;

export const national = [
  { org: 'Department for Education', role: 'AI Guidance Advisory Board member', when: '2025–2026', href: '/projects/dfe-ai-advisory/' },
  { org: 'UK Government Open Innovation Team', role: 'Expert interview for research on generative AI in schools and colleges', when: '2024', href: '/projects/open-innovation-team/' },
  { org: 'Faculty, working for the Department for Education', role: 'Consultation on extending the AI Education Content Store into further education', when: '2025', href: '/projects/dfe-content-store/' },
  { org: 'Sixth Form Colleges Association', role: 'AI Taskforce member and contributing author', when: '2024', href: '/projects/sfca-ai-taskforce/' },
  { org: 'AI in Education CFO and COO Panel', role: 'Panel member, with techUK and ASCL', when: '2024–2026', href: '/projects/cfo-coo-ai-panel/' },
  { org: 'Sussex Local Skills Improvement Plan', role: 'Education representative on the Priority 2 Action Advisory Group', when: '2026–present', href: '/projects/sussex-lsip/' },
] as const;
