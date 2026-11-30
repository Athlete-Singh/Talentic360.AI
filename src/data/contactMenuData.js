export const CONTACT_MENU_TABS = [
  {
    id: 'candidate',
    label: 'Candidate Panel',
    description: 'Explore roles, apprenticeships & skilling tracks.',
    icon: 'UserCheck',
    accentGradient: 'from-[#2c60ea] to-[#3b82f6]',
    underlineClass: 'bg-gradient-to-r from-[#2c60ea] to-[#38bdf8]'
  },
  {
    id: 'client',
    label: 'Client Panel',
    description: 'Hire talent, empanel & train your workforce.',
    icon: 'Building2',
    accentGradient: 'from-[#783cec] to-[#6366f1]',
    underlineClass: 'bg-gradient-to-r from-[#783cec] to-[#a855f7]'
  },
  {
    id: 'help',
    label: 'Help Centre',
    description: 'FAQs, support channels & quick answers.',
    icon: 'LifeBuoy',
    accentGradient: 'from-[#0ea5e9] to-[#10b981]',
    underlineClass: 'bg-gradient-to-r from-[#0ea5e9] to-[#10b981]'
  }
];

export const CANDIDATE_PANEL_DATA = {
  header: 'Candidate Panel – Build your career with Talentic.',
  primaryCta: {
    title: 'Apply for Job',
    description: 'Browse open roles and submit your application in minutes.',
    buttonLabel: 'Browse & Apply',
    target: { page: 'staffing' }
  },
  programmes: [
    {
      id: 'academic',
      title: 'Academic Programs',
      description: 'Bridging classrooms and careers through structured, industry-aligned learning.',
      icon: 'GraduationCap',
      gradient: 'from-[#2c60ea] to-[#4f46e5]',
      links: [
        { label: 'Academic & Industry Connect', target: { page: 'home', anchor: 'programs' } },
        { label: 'Student Apprenticeships', target: { page: 'home', anchor: 'programs' } },
        { label: 'Certifications and Skill Enhancements', target: { page: 'home', anchor: 'programs' } },
        { label: 'Post-Graduate Programs', target: { page: 'home', anchor: 'programs' } }
      ]
    },
    {
      id: 'vocational',
      title: 'Vocational Programs',
      description: 'Hands-on, job-ready training designed for real workplace demand.',
      icon: 'Wrench',
      gradient: 'from-[#783cec] to-[#a855f7]',
      links: [
        { label: 'Technical & Trade Training', target: { page: 'home', anchor: 'programs' } },
        { label: 'Apprenticeship Pathways', target: { page: 'home', anchor: 'programs' } },
        { label: 'Workforce Readiness', target: { page: 'home', anchor: 'programs' } },
        { label: 'Career Advancement', target: { page: 'home', anchor: 'programs' } }
      ]
    },
    {
      id: 'government',
      title: 'Government Programs',
      description: 'Access national skilling schemes and public-sector opportunities.',
      icon: 'Landmark',
      gradient: 'from-[#0ea5e9] to-[#0284c7]',
      links: [
        { label: 'NAPS', target: { page: 'home', anchor: 'programs' } },
        { label: 'NATS', target: { page: 'home', anchor: 'programs' } },
        { label: 'Why Skill Development Matters', target: { page: 'home', anchor: 'programs' } },
        { label: 'Public Sector Initiatives', target: { page: 'home', anchor: 'programs' } }
      ]
    },
    {
      id: 'corporate-training',
      title: 'Corporate Training',
      description: 'Upskill your teams with structured, outcome-driven programmes.',
      icon: 'Briefcase',
      gradient: 'from-[#10b981] to-[#059669]',
      links: [
        { label: 'Workforce Solutions', target: { page: 'home', anchor: 'programs' } },
        { label: 'HRMS & Workforce Management', target: { page: 'home', anchor: 'programs' } },
        { label: 'Talent Acquisition', target: { page: 'staffing' } },
        { label: 'Workforce Verification', target: { page: 'contact' } }
      ]
    }
  ]
};

export const CLIENT_PANEL_DATA = {
  header: 'Client Panel – Smart workforce solutions for your organisation.',
  primaryCards: [
    {
      id: 'workforce-requirement',
      title: 'Workforce Requirement',
      description: "Tell us the roles you need and we'll deliver the right talent.",
      icon: 'Users',
      accent: 'from-[#2c60ea] to-[#4f46e5]',
      target: { page: 'contact' }
    },
    {
      id: 'partner-with-talentic',
      title: 'Partner With Talentic',
      description: 'Enquire about long-term strategic hiring and training collaboration.',
      icon: 'Handshake',
      accent: 'from-[#783cec] to-[#a855f7]',
      target: { page: 'contact' }
    },
    {
      id: 'empanelment',
      title: 'Empanelment',
      description: 'Register your organisation as an empanelled vendor or partner.',
      icon: 'ShieldCheck',
      accent: 'from-[#0ea5e9] to-[#0284c7]',
      target: { page: 'contact' }
    }
  ],
  corporateTraining: {
    title: 'Corporate Training',
    description: 'Upskill your teams with structured, outcome-driven programmes.',
    items: [
      {
        title: 'Workforce Solutions',
        explanation: 'End-to-end scalable staffing and managed workforce operations.',
        target: { page: 'home', anchor: 'programs' }
      },
      {
        title: 'HRMS & Workforce Management',
        explanation: 'Streamlined attendance, payroll, and employee lifecycle platforms.',
        target: { page: 'home', anchor: 'programs' }
      },
      {
        title: 'Talent Acquisition',
        explanation: 'Targeted sourcing and screening for specialised white-collar roles.',
        target: { page: 'staffing' }
      },
      {
        title: 'Corporate Training',
        explanation: 'Customised technical and leadership upskilling for enterprise teams.',
        target: { page: 'home', anchor: 'programs' }
      },
      {
        title: 'Workforce Verification',
        explanation: 'Comprehensive background screening and credential compliance checks.',
        target: { page: 'contact' }
      }
    ]
  }
};

export const HELP_CENTRE_CATEGORIES = [
  'All',
  'About Talentic 360.AI',
  'Programmes & Opportunities',
  'Apprenticeships & Government Programmes',
  'Corporate & Workforce Solutions',
  'Partnerships'
];

export const HELP_QUICK_CARDS = [
  {
    id: 'candidate-support',
    title: 'Candidate Support',
    description: 'Guidance on job applications, apprenticeships, and training tracks.',
    actionLabel: 'Explore Staffing',
    icon: 'UserCheck',
    gradient: 'from-[#2c60ea] to-[#3b82f6]',
    target: { page: 'staffing' }
  },
  {
    id: 'client-support',
    title: 'Client Support',
    description: 'Submit hiring needs, empanelment requests, or training briefs.',
    actionLabel: 'Contact Us',
    icon: 'Building2',
    gradient: 'from-[#783cec] to-[#a855f7]',
    target: { page: 'contact' }
  },
  {
    id: 'call-us',
    title: 'Call Us',
    description: 'Speak directly with our Pune support desk during business hours.',
    actionLabel: '+91 98765 43210',
    icon: 'Phone',
    gradient: 'from-[#0ea5e9] to-[#0284c7]',
    href: 'tel:+919876543210'
  },
  {
    id: 'whatsapp-email',
    title: 'WhatsApp / Email Us',
    description: 'Message us on WhatsApp or email info@talentic360.ai anytime.',
    actionLabel: 'Chat on WhatsApp',
    icon: 'MessageCircle',
    gradient: 'from-[#10b981] to-[#059669]',
    href: 'https://wa.me/919876543210'
  }
];

export const HELP_CENTRE_FAQS = [
  // About Talentic 360.AI
  {
    id: 'about-1',
    category: 'About Talentic 360.AI',
    question: 'What is Talentic 360.AI?',
    answer:
      'Talentic 360.AI is an HR & Workforce Solutions Ecosystem connecting academic development, vocational training, talent sourcing, workforce readiness, HR and workforce management, apprenticeships and related workforce initiatives.'
  },
  {
    id: 'about-2',
    category: 'About Talentic 360.AI',
    question: 'Is Talentic 360.AI only a recruitment platform?',
    answer:
      'No. Talent sourcing is one part of the ecosystem. Talentic 360.AI works across multiple stages of the workforce journey, including learning, skilling, apprenticeships, workforce readiness, deployment, HRMS, workforce management and career development.'
  },
  {
    id: 'about-3',
    category: 'About Talentic 360.AI',
    question: 'Who can use Talentic 360.AI?',
    answer:
      'Our ecosystem is designed to support employers, educational institutions, students, professionals and workforce participants, depending on the relevant solution or program.'
  },

  // Programmes & Opportunities
  {
    id: 'prog-1',
    category: 'Programmes & Opportunities',
    question: 'Does Talentic 360.AI offer programmes for students?',
    answer:
      'Yes. Student-focused opportunities can include academic programmes, skill enhancement, certification, apprenticeships, industry exposure, post-graduate programmes and workforce-readiness pathways.'
  },
  {
    id: 'prog-2',
    category: 'Programmes & Opportunities',
    question: 'Does Talentic 360.AI offer vocational training?',
    answer:
      'Yes. Our vocational ecosystem includes technical and trade-oriented learning, skill development, workforce readiness, apprenticeship pathways and career-development opportunities.'
  },
  {
    id: 'prog-3',
    category: 'Programmes & Opportunities',
    question: 'Are Post-Graduate Programmes available?',
    answer:
      'Post-Graduate Programmes form part of the Academic ecosystem. Availability, eligibility and program structure can vary by offering.'
  },
  {
    id: 'prog-4',
    category: 'Programmes & Opportunities',
    question: 'Does Talentic 360.AI offer Remote Programmes?',
    answer:
      "Yes. Remote Programmes form part of Talentic 360.AI's broader Corporate Programmes portfolio. Specific program structure, eligibility and availability depend on the individual program."
  },
  {
    id: 'prog-5',
    category: 'Programmes & Opportunities',
    question: 'Does Talentic 360.AI offer Volunteering Programmes?',
    answer:
      'Yes. Talentic 360.AI provides Volunteering Programmes designed to create opportunities for participation, practical exposure, contribution and professional development. Availability depends on active opportunities.'
  },

  // Apprenticeships & Government Programmes
  {
    id: 'gov-1',
    category: 'Apprenticeships & Government Programmes',
    question: 'Does Talentic 360.AI support apprenticeships?',
    answer:
      'Yes. Apprenticeships are part of our connected education-to-workforce ecosystem. Relevant pathways can include student and workforce apprenticeship opportunities as well as applicable government-linked initiatives.'
  },
  {
    id: 'gov-2',
    category: 'Apprenticeships & Government Programmes',
    question: 'What are NAPS and NATS?',
    answer:
      "NAPS and NATS are apprenticeship initiatives in India. Talentic 360.AI's Government section provides information on the relevant pathways and participation opportunities connected with these programmes."
  },
  {
    id: 'gov-3',
    category: 'Apprenticeships & Government Programmes',
    question: 'Does Talentic 360.AI work with educational institutions?',
    answer:
      'Yes. We support academic-industry connections and institutional collaborations focused on areas such as student development, industry exposure, apprenticeships, skill enhancement and employability.'
  },

  // Corporate & Workforce Solutions
  {
    id: 'corp-1',
    category: 'Corporate & Workforce Solutions',
    question: 'Can organisations use Talentic 360.AI for workforce solutions?',
    answer:
      'Yes. Corporate solutions can include workforce planning, talent sourcing, workforce readiness, deployment coordination, HRMS, workforce management, corporate training and related workforce support.'
  },
  {
    id: 'corp-2',
    category: 'Corporate & Workforce Solutions',
    question: 'What does the HRMS & Workforce Management solution cover?',
    answer:
      'The ecosystem can support areas such as employee administration, onboarding, attendance management, documentation, workforce monitoring, employee support and workforce visibility.'
  },
  {
    id: 'corp-3',
    category: 'Corporate & Workforce Solutions',
    question: 'Does Talentic 360.AI provide corporate training?',
    answer:
      'Yes. Corporate training and workforce-development initiatives can support employee upskilling, professional development and industry-aligned capabilities.'
  },

  // Partnerships
  {
    id: 'part-1',
    category: 'Partnerships',
    question: 'Can our college or institution partner with Talentic 360.AI?',
    answer:
      'Institutions interested in academic-industry collaboration, apprenticeships, skill development, student opportunities or related initiatives can submit a partnership enquiry through the website.'
  },
  {
    id: 'part-2',
    category: 'Partnerships',
    question: 'Can employers partner with Talentic 360.AI?',
    answer:
      'Yes. Employers can connect with Talentic 360.AI regarding workforce requirements, talent sourcing, workforce management, training, apprenticeships and other relevant corporate solutions.'
  },
  {
    id: 'part-3',
    category: 'Partnerships',
    question: 'How do I get started?',
    answer:
      'Choose the solution, program or pathway most relevant to you and submit an enquiry. The Talentic 360.AI team can then guide you towards the appropriate next step.'
  }
];

