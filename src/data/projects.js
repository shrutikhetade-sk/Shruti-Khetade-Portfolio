import { toxicity } from './caseStudies/toxicity'
import { mmns } from './caseStudies/mmns'
import { snowOps } from './caseStudies/snowOps'
import { acs } from './caseStudies/acs'
import { arcon } from './caseStudies/arcon'
import { capgemini } from './caseStudies/capgemini'
import { habcti } from './caseStudies/habcti'
import { temu } from './caseStudies/temu'
// Case studies, in the order Shruti chose.
// Only facts Shruti has stated are filled in. Everything marked `draft: true`
// or left as `null` is placeholder content to write together.
// `park` + `trails` are reserved for the 3D "Park Mode" (coming later).

export const projects = [
  {
    slug: 'mmns',
    title: 'Maryland Museum of Natural Sciences',
    short: 'MMNS',
    kind: 'UX Research & Web Design',
    summary:
      'Redesigning the website of a newly designated, volunteer-run state museum and carrying its new name across it. A 7-month UMD iConsultancy capstone, now moving from research into design.',
    role: 'UX Researcher',
    team: '6-person iConsultancy team · INST755 & INST756',
    timeline: 'Nov 2026 – May 2027',
    stampDate: '2026 – 27',
    status: 'in-progress',
    tags: ['Usability Testing', 'Focus Group', 'Interpretation Sessions', 'Web Design', 'Rebrand'],
    color: 'green',
    icon: 'museum',
    park: null,
    sections: mmns.sections,
  },
  {
    slug: 'snow-ops',
    title: 'Snow Plow Operations',
    short: 'Snow Ops',
    kind: 'UX Design & Prototyping',
    summary:
      'A communication tool for the City of Bowie’s snow operations: a phone app for drivers, contractors and inspectors and a dashboard for the supervisor, designed to replace radio relays, whiteboards and paper maps.',
    role: 'Design & Prototype Lead · Responsible AI Reviewer',
    team: '3-person team · UMD AI Adoption Clinic',
    timeline: 'Fall 2026',
    stampDate: 'Fall 2026',
    tags: ['Wireframing', 'Prototyping', 'Design System', 'Responsible AI', 'Dashboard'],
    color: 'sky',
    icon: 'snowflake',
    park: null,
    sections: snowOps.sections,
  },
  {
    slug: 'hab-cti',
    title: 'HAB-CTI Website',
    short: 'HAB-CTI',
    kind: 'UX Design & Project Management',
    summary:
      'Designed the internal page template every law and permit page on habctrl.info now follows, a brand-new searchable A–Z glossary and a lo-fi mobile base, then helped build the site in React, Tailwind and WordPress.',
    role: 'UX Designer & Project Manager',
    team: '3-person team · iConsultancy',
    timeline: 'Mar 2026 – Nov 2026',
    stampDate: '2026',
    status: null,
    tags: ['Information Architecture', 'Page Templates', 'Search', 'Figma', 'React', 'WordPress'],
    color: 'sky',
    icon: 'bloom',
    link: 'https://habctrl.info/',
    park: null,
    sections: habcti.sections,
  },
  {
    slug: 'acs',
    title: 'ACS Publications Migration',
    short: 'ACS',
    kind: 'Front-End Development Internship',
    summary:
      'Built responsive, accessible pages and validated 90+ migrated journals as ACS Publications moved to the Silverchair platform, plus researched copyediting tools for the C&EN editorial team.',
    role: 'Frontend Developer Intern',
    team: 'GTS CE Team · Publications Division',
    timeline: 'May 2026 – Aug 2026',
    stampDate: 'Summer 2026',
    status: null,
    tags: ['Frontend Development', 'Figma', 'Responsive Design', 'QA Testing', 'CMS Migration', 'Tool Evaluation'],
    color: 'coral',
    icon: 'beakers',
    park: null,
    sections: acs.sections,
  },
  {
    slug: 'toxicity',
    title: 'Toxicity in Online Multiplayer Games',
    short: 'Toxicity',
    kind: 'Mixed-Methods UX Research',
    summary:
      'A six-person UX research study on how players experience toxicity in online multiplayer games, using 26 surveys, 6 contextual interviews, affinity mapping, personas and a relationship model, ending in three design visions.',
    role: 'UX Researcher',
    team: '6-person team · INST710 UX Research Methods',
    timeline: 'Fall 2025',
    stampDate: 'UMD · HCI',
    status: null,
    tags: ['Surveys', 'Contextual Interviews', 'Affinity Mapping', 'Personas', 'Visioning'],
    color: 'plum',
    icon: 'controller',
    sections: toxicity.sections,
    park: null,
  },
  {
    slug: 'temu',
    title: 'Temu Usability Evaluation & Redesign',
    short: 'Temu',
    kind: 'Usability Testing & Redesign',
    summary:
      'An expert review against Shneiderman’s Golden Rules and six moderated usability sessions on whether shoppers can buy what they came for, followed by a calmer, more accessible home screen redesign.',
    role: 'UX Researcher & Designer',
    team: 'Individual project',
    timeline: 'Fall 2025',
    stampDate: 'UMD · HCI',
    status: null,
    tags: ['Heuristic Evaluation', 'Usability Testing', 'Think-Aloud', 'Redesign', 'Mobile'],
    color: 'yellow',
    icon: 'tshirt',
    park: null,
    sections: temu.sections,
  },
  {
    slug: 'arcon',
    nda: true,
    title: 'Cybersecurity Product UX at Arcon',
    short: 'Arcon',
    kind: 'UX Research & Front-End Engineering',
    summary:
      'Researched, redesigned and built the temporary server access flow for a privileged access management product, cutting task time by ~30% and raising satisfaction by ~50%, plus two security features built solo.',
    role: 'Software Developer · UX Research',
    team: 'Solo developer-researcher across 3 product teams',
    timeline: 'May 2023 – Jul 2025',
    stampDate: '2023 – 25',
    status: null,
    tags: ['Surveys', 'Interviews', 'Contextual Inquiry', 'Usability Testing', 'Angular'],
    color: 'plum',
    icon: 'shield',
    park: null,
    sections: arcon.sections,
  },
  {
    slug: 'capgemini',
    nda: true,
    title: 'Industrial IoT Dashboards at Capgemini',
    short: 'Capgemini',
    kind: 'Data-Intensive Dashboard Design',
    summary:
      'Led a four-person team building an Industrial IoT dashboard that turns sensor data from plants in several locations into table and graph views, shaped by what we learned on the plant floor.',
    role: 'Sr. Analyst / Software Engineer',
    team: 'Led a 4-member dev team',
    timeline: 'Nov 2020 – Apr 2023',
    stampDate: '2020 – 23',
    status: null,
    tags: ['Dashboards', 'Data Visualization', 'Usability Walkthroughs', 'Team Lead', 'Angular'],
    color: 'green',
    icon: 'dashboard',
    park: null,
    sections: capgemini.sections,
  },
]

// Shared case-study outline. Each section becomes one "trail stop" in Park Mode.
export const caseStudySections = [
  { id: 'context', label: 'Context', prompt: 'Who was this for, and what was the situation?' },
  { id: 'problem', label: 'The problem', prompt: 'What was broken or missing, and for whom?' },
  { id: 'research', label: 'Research', prompt: 'Methods, participants, and what we learned.' },
  { id: 'design', label: 'Design', prompt: 'Ideas, iterations and key decisions.' },
  { id: 'testing', label: 'Testing & iteration', prompt: 'How the design was validated and changed.' },
  { id: 'outcome', label: 'Outcome', prompt: 'What shipped and what changed (only verified numbers).' },
  { id: 'reflection', label: 'Reflection', prompt: 'What I learned and would do differently.' },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
