export interface SectorItem {
  id: string;
  title: string;
  summary: string;
  services: string[];
  accentColor: string;
  image?: string;
}

export interface StageItem {
  number: string;
  title: string;
  subtitle: string;
  activities: string[];
  accentColor: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  activities: string[];
  summary: string;
  accentColor: string;
}

export interface EngagementModel {
  model: string;
  bestSuitedFor: string;
  ourRole: string;
}

export interface ProjectEngagement {
  name: string;
  location: string;
  description: string;
  sector: string;
}

export const COMPANY = {
  name: 'Milestones Development Solutions',
  tagline: 'Shaping Potential. Advancing Lives.',
  closingTagline: 'Turning Potential into Meaningful Milestones',
  heroHeadline: 'From Concept to Sustainable Institution',
  heroSubtitle:
    'Institutional Development & Management Consultancy for child development, healthcare, rehabilitation, senior care and the social sector.',
  sectorStrip: [
    'Child Development',
    'Early Intervention',
    'Healthcare',
    'Rehabilitation',
    'Palliative Care',
    'Senior Care',
    'Education',
    'CSR',
  ],
  location: 'Kochi, Kerala, India',
  addressPlaceholder: '[Full address]',
  phonePlaceholder: '[Phone number]',
  emailPlaceholder: '[Email address]',
  websitePlaceholder: '[Website]',
  leaders: [
    {
      initials: 'MM',
      name: 'Mithun Mathew',
      role: 'Co-Lead',
      bioPlaceholder: '[Add a two-line professional profile]',
      accentColor: '#123A4A',
    },
    {
      initials: 'JA',
      name: 'Johns Augustine',
      role: 'Co-Lead',
      bioPlaceholder: '[Add a two-line professional profile]',
      accentColor: '#7B135D',
    },
  ],
  advisoryBenchNote:
    'Engagements draw on a clinical advisory bench of specialists in paediatrics, developmental disorders and therapy disciplines, and on associate professionals in architecture, finance, law and HR.',
};

export const WHO_WE_ARE = {
  headline: 'We build institutions that are not merely established, but sustainable.',
  paragraphs: [
    'Milestones Development Solutions is an institutional development and management consultancy. We help organisations plan, build, launch, operate and hand over institutions in child development, healthcare, rehabilitation, palliative care, senior care, education and the wider social sector.',
    'Many promising institutions stall between intention and impact. A trust may hold land but lack a service model; a CSR sponsor may fund infrastructure that is never fully used. Milestones closes that gap.',
    'Where agreed, we stay engaged through recruitment, systems, branding, outreach and daily operations, then transfer management once agreed milestones are met.',
  ],
  atAGlance: [
    {
      label: 'Discipline',
      value: 'Institutional development, project implementation and management consultancy',
    },
    {
      label: 'Core Sectors',
      value:
        'Child development & early intervention · Healthcare & rehabilitation · Palliative & hospice care · Senior care · Education · Social sector & CSR',
    },
    {
      label: 'Signature Model',
      value: 'Concept to Sustainability: a six-stage lifecycle from Concept to Transition',
    },
    {
      label: 'Engagements',
      value:
        'Advisory · Project development · Turnkey implementation · Managed operations · Retainership',
    },
    {
      label: 'Partners',
      value:
        'Trusts, NGOs, dioceses and congregations, hospitals, schools, CSR foundations, promoters and public bodies',
    },
    {
      label: 'Geography',
      value: 'Kerala, with partnerships across India and beyond',
    },
  ],
};

export const PURPOSE = {
  vision:
    'To be the trusted institutional development partner for organisations creating high-quality, sustainable and socially impactful institutions in child development, healthcare, rehabilitation, senior care and allied sectors.',
  mission:
    'To convert ideas, infrastructure, professional expertise and social commitment into sustainable institutions, through integrated support from concept to implementation, stabilisation and transition.',
  coreValues: [
    {
      title: 'Purpose first',
      description: 'Every institution is designed around the people it serves, not around the building.',
      color: '#123A4A',
    },
    {
      title: 'Evidence over assumption',
      description: 'Decisions rest on need assessments, demographic data and realistic financial models.',
      color: '#4B3B8C',
    },
    {
      title: 'Professional integrity',
      description:
        'Regulated clinical and therapeutic work is delivered only by qualified, registered professionals.',
      color: '#2B9CD8',
    },
    {
      title: 'Accountability',
      description: 'Every engagement carries defined milestones, reporting and performance measures.',
      color: '#2E6B34',
    },
    {
      title: 'Sustainability',
      description: 'We build for long-term viability, not a short-term launch.',
      color: '#C8A415',
    },
    {
      title: 'Partnership and dignity',
      description:
        "We respect each client's mission, ownership and ethos, and the dignity of every beneficiary.",
      color: '#E86B1A',
    },
    {
      title: 'Capacity transfer',
      description: 'Success is measured by how capable the institution is after we step back.',
      color: '#C8232C',
    },
  ],
};

export const PATHWAY_STEPS = [
  { label: 'Idea', color: '#123A4A' },
  { label: 'Feasibility', color: '#4B3B8C' },
  { label: 'Project Design', color: '#2B9CD8' },
  { label: 'Infrastructure', color: '#2E6B34' },
  { label: 'Team', color: '#C8A415' },
  { label: 'Systems', color: '#E86B1A' },
  { label: 'Launch', color: '#D61F1F' },
  { label: 'Operations', color: '#6B1D1D' },
  { label: 'Growth', color: '#7B135D' },
  { label: 'Stabilisation', color: '#310D44' },
  { label: 'Handover', color: '#063B3A' },
];

export const GUIDING_PRINCIPLES = [
  {
    title: 'Need-based development',
    description:
      'Services shaped by community need, demographics, service gaps and local opportunity.',
  },
  {
    title: 'Professional structuring',
    description: 'A fit-for-purpose structure, manpower plan, service mix and financial model.',
  },
  {
    title: 'Operational readiness',
    description: 'Institutions prepared to function effectively from day one, not merely inaugurated.',
  },
  {
    title: 'Financial sustainability',
    description: 'Revenue models, referral pipelines and utilisation targets built in from the start.',
  },
  {
    title: 'Quality and systems',
    description: 'SOPs, documentation, workflows and monitoring for consistent, auditable delivery.',
  },
  {
    title: 'Capacity building',
    description: 'Teams recruited, inducted, trained and mentored for lasting competence.',
  },
  {
    title: 'Planned transition',
    description: 'Management transferred progressively once agreed milestones are achieved.',
  },
];

export const STAGES: StageItem[] = [
  {
    number: '01',
    title: 'Concept',
    subtitle: 'Understanding the vision, need, target population and objectives',
    activities: ['Stakeholder consultations', 'Need assessment', 'Concept note'],
    accentColor: '#123A4A',
  },
  {
    number: '02',
    title: 'Design',
    subtitle: 'Defining what the institution will be and how it stays viable',
    activities: [
      'Feasibility study',
      'Business case',
      'DPR',
      'Service model',
      'Financial projections',
      'Roadmap',
    ],
    accentColor: '#4B3B8C',
  },
  {
    number: '03',
    title: 'Build',
    subtitle: 'Creating the physical, human and systems foundation',
    activities: [
      'Space planning',
      'Procurement',
      'Recruitment',
      'SOPs',
      'Brand identity',
      'Regulatory filings',
    ],
    accentColor: '#2E6B34',
  },
  {
    number: '04',
    title: 'Launch',
    subtitle: 'Commissioning and activating services',
    activities: [
      'Team onboarding',
      'Service activation',
      'Launch campaign',
      'Referral and community network',
    ],
    accentColor: '#E86B1A',
  },
  {
    number: '05',
    title: 'Stabilise & Grow',
    subtitle: 'Achieving operational and financial stability',
    activities: [
      'Operational management',
      'Quality systems',
      'Business development',
      'Partnerships',
      'MIS reporting',
    ],
    accentColor: '#C8232C',
  },
  {
    number: '06',
    title: 'Transition',
    subtitle: 'Transferring systems and management to the owner',
    activities: [
      'Management training',
      'Process documentation',
      'Staged handover',
      'Post-handover advisory',
    ],
    accentColor: '#7B135D',
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'child-development',
    title: 'Child Development & Early Intervention',
    summary:
      'Dedicated multidisciplinary centres designed around early identification, neurodevelopmental care, and inclusive learning.',
    services: [
      'Child development and early intervention centres',
      'Autism and neurodevelopmental services',
      'Speech and language, occupational and behaviour therapy',
      'Sensory integration',
      'Learning and behavioural support',
      'Special education',
      'Child guidance and counselling',
    ],
    accentColor: '#123A4A',
    image: '/images/child-development.jpg',
  },
  {
    id: 'healthcare-rehabilitation',
    title: 'Healthcare, Rehabilitation & Palliative Care',
    summary:
      'Clinical, neuro-rehabilitation, palliative, and continuing-care institutions engineered for compassionate, auditable care.',
    services: [
      'Rehabilitation and multidisciplinary therapy centres',
      'Neuro-rehabilitation',
      'Pain and palliative care',
      'Hospice and continuing care',
      'Home healthcare',
      'Post-hospital care',
      'Allied health services',
    ],
    accentColor: '#C8232C',
    image: '/images/healthcare-rehab.jpg',
  },
  {
    id: 'senior-care',
    title: 'Senior & Long-Term Care',
    summary:
      'Dignified residential, assisted living, and dementia-supportive communities built for active ageing and family confidence.',
    services: [
      'Senior living communities',
      'Assisted living',
      'Residential and long-term care',
      'Dementia and supportive care models',
      'Active ageing and wellness',
      'Age-friendly community initiatives',
    ],
    accentColor: '#7B135D',
  },
  {
    id: 'education-capacity',
    title: 'Education & Capacity Building',
    summary:
      'Inclusive educational facilities, professional training institutes, and structured capability programmes for caregivers and staff.',
    services: [
      'Special and inclusive education facilities',
      'Professional training institutes',
      'Continuing education',
      'Parent, caregiver and staff capacity building',
    ],
    accentColor: '#2E6B34',
  },
  {
    id: 'social-sector-csr',
    title: 'Social Sector, CSR & Institutional Development',
    summary:
      'Structured programme design, institutional restructuring, and CSR-aligned implementation with clear monitoring frameworks.',
    services: [
      'NGO and trust project development',
      'CSR programme design',
      'Community-based programmes',
      'Institutional restructuring',
      'Programme design, implementation and monitoring',
    ],
    accentColor: '#4B3B8C',
    image: '/images/institutional-planning.jpg',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategy-feasibility',
    number: '01',
    title: 'Strategy & Feasibility',
    summary:
      'Groundwork studies and board-ready financial cases that validate institutional viability before capital is committed.',
    activities: [
      'Need assessments',
      'Market and demographic studies',
      'Feasibility studies',
      'Business cases',
      'DPRs',
      'Financial projections',
      'Board-level proposals',
    ],
    accentColor: '#123A4A',
  },
  {
    id: 'infrastructure-procurement',
    number: '02',
    title: 'Infrastructure & Procurement',
    summary:
      'Purpose-built, accessible therapy and care environments coordinated across architects, contractors, and vendors.',
    activities: [
      'Space planning',
      'Therapy and child-friendly environments',
      'Accessibility and safety',
      'Coordination of architects and contractors',
      'Equipment and IT sourcing',
    ],
    accentColor: '#4B3B8C',
  },
  {
    id: 'people-capability',
    number: '03',
    title: 'People & Capability',
    summary:
      'Building competent, mission-aligned clinical and managerial teams backed by clear HR structures.',
    activities: [
      'Organisation design',
      'Manpower planning',
      'Recruitment of clinical and managerial staff',
      'HR policies and pay structures',
      'Induction and training',
    ],
    accentColor: '#2E6B34',
  },
  {
    id: 'systems-quality',
    number: '04',
    title: 'Systems & Quality',
    summary:
      'Standardised operating procedures, clinical workflows, and safeguarding systems for consistent delivery.',
    activities: [
      'SOPs',
      'Clinical and therapy workflows',
      'Intake, assessment and referral',
      'Records and MIS',
      'Quality assurance',
      'Safeguarding and grievance redressal',
    ],
    accentColor: '#6B1D1D',
  },
  {
    id: 'regulatory-facilitation',
    number: '05',
    title: 'Regulatory Facilitation',
    summary:
      'Structured coordination of statutory registrations, licences, and affiliations with qualified professionals.',
    activities: [
      'Registrations, licences, affiliations and statutory approvals, coordinated with appropriately qualified professionals',
    ],
    accentColor: '#C8232C',
  },
  {
    id: 'brand-outreach-growth',
    number: '06',
    title: 'Brand, Outreach & Growth',
    summary:
      'Positioning institutions for community trust, steady referral networks, and long-term utilisation.',
    activities: [
      'Naming and brand identity',
      'Launch strategy',
      'Digital and community outreach',
      'Referral networks',
      'Partnerships and business development',
    ],
    accentColor: '#7B135D',
  },
  {
    id: 'operational-management',
    number: '07',
    title: 'Operational Management',
    summary:
      'Hands-on, time-bound management of new or existing institutions through incubation and growth.',
    activities: [
      'Time-bound management of new or existing institutions',
      'Supervision',
      'Scheduling',
      'Finance and administration',
      'Performance reporting',
    ],
    accentColor: '#310D44',
  },
  {
    id: 'transition-advisory',
    number: '08',
    title: 'Transition & Advisory',
    summary:
      'Progressive handover of leadership and systems to the owner, supported by ongoing retainership options.',
    activities: [
      'Structured handover',
      'Management training',
      'Process transfer',
      'Post-handover review',
      'Monthly, quarterly or annual retainerships',
    ],
    accentColor: '#063B3A',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    model: 'Advisory',
    bestSuitedFor: 'Institutions needing a feasibility study, business case, DPR or board proposal',
    ourRole: 'Defined-scope consultancy and deliverables',
  },
  {
    model: 'Project Development',
    bestSuitedFor: 'Promoters with a confirmed concept who need design and set-up',
    ourRole: 'Design, build and launch support (Stages 02–04)',
  },
  {
    model: 'Turnkey Implementation',
    bestSuitedFor: 'Owners seeking one accountable partner from idea to operations',
    ourRole: 'End-to-end delivery (Stages 01–05)',
  },
  {
    model: 'Managed Operations & Handover',
    bestSuitedFor: 'Institutions needing professional management during incubation',
    ourRole: 'Time-bound management, then structured transition (Stages 05–06)',
  },
  {
    model: 'Retainership',
    bestSuitedFor: 'Established institutions seeking ongoing expertise',
    ourRole: 'Periodic advisory, HR, compliance and growth support',
  },
];

export const COMMERCIAL_STRUCTURES = [
  'Fixed project fees',
  'Professional fees',
  'Management fees',
  'Mobilisation charges',
  'Procurement coordination',
  'Milestone-linked payments',
  'Retainers',
  'Performance- or revenue-linked fees',
];

export const WHO_WE_PARTNER_WITH = [
  {
    title: 'Religious & mission institutions, dioceses and congregations',
    description:
      'Turning campuses, buildings and mission commitments into professionally managed care and education institutions',
    color: '#123A4A',
  },
  {
    title: 'Charitable trusts, societies and NGOs',
    description: 'Designing new programmes and institutions, and strengthening existing ones',
    color: '#4B3B8C',
  },
  {
    title: 'Hospitals and healthcare organisations',
    description: 'Adding rehabilitation, therapy, palliative or continuing-care service lines',
    color: '#C8232C',
  },
  {
    title: 'Educational institutions',
    description: 'Establishing child development, special education and learning-support units',
    color: '#2E6B34',
  },
  {
    title: 'Companies and CSR foundations',
    description: 'Designing, implementing and monitoring CSR-funded institutions with clear outcomes',
    color: '#7B135D',
  },
  {
    title: 'Promoters, investors and social entrepreneurs',
    description: 'Building viable, quality-led care enterprises',
    color: '#6B1D1D',
  },
  {
    title: 'Government and local bodies',
    description: 'Programme design, institutional models and implementation support',
    color: '#310D44',
  },
  {
    title: 'Community-based organisations',
    description: 'Capacity building and community-rooted service models',
    color: '#063B3A',
  },
];

export const NINE_DISCIPLINES = [
  { name: 'Strategy', color: '#123A4A' },
  { name: 'Project Development', color: '#4B3B8C' },
  { name: 'Infrastructure', color: '#2E6B34' },
  { name: 'Human Resources', color: '#C8A415' },
  { name: 'Systems', color: '#E86B1A' },
  { name: 'Branding', color: '#C8232C' },
  { name: 'Operations', color: '#6B1D1D' },
  { name: 'Business Development', color: '#7B135D' },
  { name: 'Transition', color: '#310D44' },
];

export const MILESTONES_ADVANTAGE = [
  {
    title: 'Single point of accountability',
    description: 'One partner owns the outcome across planning, set-up and operations.',
  },
  {
    title: 'Operator mindset',
    description: 'We design what we are prepared to run, so plans are practical and costed.',
  },
  {
    title: 'Sector specialisation',
    description: 'Deep focus on child development, rehabilitation, palliative and senior care.',
  },
  {
    title: 'Built-in sustainability',
    description: 'Revenue, referral and utilisation models designed in from day one.',
  },
  {
    title: 'Planned exit',
    description: 'Clear transition milestones protect ownership and build internal capability.',
  },
  {
    title: 'Mission sensitivity',
    description: 'At ease within the ethos of faith-based, charitable and community institutions.',
  },
  {
    title: 'Local depth, international standards',
    description:
      "Rooted in Kerala's context; structured to the standards boards, funders and CSR sponsors expect.",
  },
];

export const GOVERNANCE_PILLARS = [
  {
    title: 'Professional compliance',
    description:
      'Activities requiring a statutory qualification, registration or licence are carried out only by or through appropriately qualified and authorised professionals.',
  },
  {
    title: 'Regulatory alignment',
    description:
      'Institutions are structured with reference to applicable disability, health, education, labour and charitable-institution frameworks.',
  },
  {
    title: 'Child and adult safeguarding',
    description:
      'Every institution we develop is equipped with safeguarding policies, codes of conduct, reporting procedures and grievance redressal.',
  },
  {
    title: 'Clinical and service quality',
    description:
      'Standardised assessment, documentation, workflows and quality reviews support consistent, measurable outcomes.',
  },
  {
    title: 'Transparency and reporting',
    description:
      'Clients and funders receive structured progress reports against agreed milestones and indicators.',
  },
  {
    title: 'Confidentiality and data protection',
    description:
      'Client, beneficiary and institutional information is handled confidentially and in line with applicable data-protection law.',
  },
  {
    title: 'Ethical conduct',
    description:
      'We avoid conflicts of interest and disclose any commercial relationships connected with procurement or partnerships.',
  },
];

export const SOCIAL_IMPACT = {
  sdgs: [
    {
      code: 'SDG 3',
      title: 'Good Health and Well-being',
      description: 'Rehabilitation, palliative, hospice, therapy and senior care services',
      color: '#2E6B34',
    },
    {
      code: 'SDG 4',
      title: 'Quality Education',
      description: 'Early intervention, special education and inclusive learning support',
      color: '#C8232C',
    },
    {
      code: 'SDG 10',
      title: 'Reduced Inequalities',
      description: 'Services for persons with disabilities, older persons and underserved communities',
      color: '#7B135D',
    },
    {
      code: 'SDG 17',
      title: 'Partnerships for the Goals',
      description: 'Collaboration between trusts, corporates, government and professionals',
      color: '#123A4A',
    },
  ],
  frameworks: [
    {
      title: 'Companies Act 2013, Schedule VII',
      description:
        'Health care; education including special education; facilities for senior citizens; reducing inequalities faced by disadvantaged groups',
    },
    {
      title: 'Rights of Persons with Disabilities Act, 2016',
      description:
        'Early identification, intervention, rehabilitation and inclusive education services',
    },
  ],
  forCsrSponsors: [
    'Theory of Change & logframe',
    'Implementation-agency support',
    'Fund-utilisation tracking',
    'Outcome indicators',
    'Impact reporting',
    'Donor-ready documentation',
  ],
};

export const SELECT_ENGAGEMENTS: ProjectEngagement[] = [
  {
    name: 'Vikas Vidyalaya, St. Joseph Province (CMI)',
    location: 'Kottayam',
    description:
      'Strategic business case for a Multidisciplinary Child Development Centre, with payback analysis, risk register and CSR fund mobilisation',
    sector: 'Child Development',
  },
  {
    name: 'Mar Baselios Medical Mission Association',
    location: 'Kothamangalam',
    description:
      'Proposal for a Pain & Palliative, Hospice, Dementia Care and Rehabilitation Centre in a 20,000 sq. ft. facility, with a two-year managed handover',
    sector: 'Healthcare & Palliative Care',
  },
  {
    name: 'Geothirbhavan (Georgian CMI Centre)',
    location: 'Pala, Kottayam',
    description:
      'Concept note and financial projections for a Child Development Centre in a 6,500 sq. ft. facility',
    sector: 'Child Development',
  },
  {
    name: 'Alphonsa Child Development Centre, supported by K Chittilappilly Foundation',
    location: 'Karukutty',
    description: 'CSR donor submission and implementation timeline for centre renovation',
    sector: 'Social Sector & CSR',
  },
  {
    name: 'CMI Province',
    location: 'Thiruvananthapuram',
    description:
      'Institutional advocacy for a proposed RCI-recognised postgraduate institution in rehabilitation and allied health',
    sector: 'Education & Capacity Building',
  },
];
