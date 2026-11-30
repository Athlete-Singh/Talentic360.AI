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
  'General',
  'Candidates',
  'Clients',
  'Programs',
  'Government Schemes',
  'Account & Technical'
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
  // General
  {
    id: 'gen-1',
    category: 'General',
    question: 'What is Talentic 360.AI?',
    answer:
      'Talentic 360.AI is a workforce and skill-development company offering staffing, training, apprenticeship and HR solutions.'
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'Where is Talentic located?',
    answer:
      'We are based in Pune and serve candidates and organisations across India.'
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'How can I contact the team?',
    answer:
      'Use the Contact form, call us, or message us on WhatsApp.'
  },
  {
    id: 'gen-4',
    category: 'General',
    question: 'What are your working hours?',
    answer:
      'Monday to Saturday, 10:00 AM to 6:30 PM IST.'
  },

  // Candidates
  {
    id: 'cand-1',
    category: 'Candidates',
    question: 'How do I apply for a job?',
    answer:
      'Open Candidate Panel, then Apply for Job. Choose a role, fill in your details and upload your resume.'
  },
  {
    id: 'cand-2',
    category: 'Candidates',
    question: 'Is there any fee to apply?',
    answer:
      'Please check our policy. Candidates should confirm fee details directly with the Talentic team.'
  },
  {
    id: 'cand-3',
    category: 'Candidates',
    question: 'How will I know my application status?',
    answer:
      'Our team contacts you by email or phone after shortlisting.'
  },
  {
    id: 'cand-4',
    category: 'Candidates',
    question: 'Can freshers apply?',
    answer:
      'Yes. We offer apprenticeship and training pathways for freshers and students.'
  },

  // Programs
  {
    id: 'prog-1',
    category: 'Programs',
    question: 'What programmes do you offer?',
    answer:
      'Academic, Vocational and Government programmes, plus corporate training.'
  },
  {
    id: 'prog-2',
    category: 'Programs',
    question: 'Who is eligible for apprenticeship programmes?',
    answer:
      'Eligibility depends on the programme. Contact us for specific criteria.'
  },
  {
    id: 'prog-3',
    category: 'Programs',
    question: 'Do you provide certifications?',
    answer:
      'Yes, selected programmes include certification and skill-enhancement tracks.'
  },
  {
    id: 'prog-4',
    category: 'Programs',
    question: 'Are remote or hybrid learning options available?',
    answer:
      'Yes, we offer online training courses, virtual workshops, self-paced learning, and hybrid programmes.'
  },

  // Government Schemes
  {
    id: 'gov-1',
    category: 'Government Schemes',
    question: 'What are NAPS and NATS?',
    answer:
      'NAPS is the National Apprenticeship Promotion Scheme and NATS is the National Apprenticeship Training Scheme. Both are government initiatives supporting apprenticeship training.'
  },
  {
    id: 'gov-2',
    category: 'Government Schemes',
    question: 'Can my organisation benefit from them?',
    answer:
      'Eligible employers can engage apprentices under these schemes. Contact us to learn more.'
  },
  {
    id: 'gov-3',
    category: 'Government Schemes',
    question: 'Do you support Skill India and PMKVY aligned programmes?',
    answer:
      'Yes, we collaborate on national skill-development initiatives and public-sector training pathways.'
  },
  {
    id: 'gov-4',
    category: 'Government Schemes',
    question: 'How can institutions partner for government skilling schemes?',
    answer:
      'Reach out through the Client Panel or Contact Us form with your institution details and target scheme.'
  },

  // Clients
  {
    id: 'cli-1',
    category: 'Clients',
    question: 'How do I submit a workforce requirement?',
    answer:
      'Open Client Panel, then Workforce Requirement, and share your role details.'
  },
  {
    id: 'cli-2',
    category: 'Clients',
    question: 'What is empanelment?',
    answer:
      'It is the process of registering your organisation as an approved partner or vendor with Talentic.'
  },
  {
    id: 'cli-3',
    category: 'Clients',
    question: 'Do you offer corporate training and workforce verification?',
    answer:
      'Yes. We provide corporate training, HRMS support, talent acquisition and background and workforce verification.'
  },
  {
    id: 'cli-4',
    category: 'Clients',
    question: 'Which industries does Talentic 360.AI serve?',
    answer:
      'We serve 40+ sectors including IT, Engineering & Manufacturing, Healthcare, Finance, Telecom, and Automotive.'
  },

  // Account & Technical
  {
    id: 'tech-1',
    category: 'Account & Technical',
    question: "I'm facing a website issue. What should I do?",
    answer:
      'Refresh the page, then contact support with a screenshot.'
  },
  {
    id: 'tech-2',
    category: 'Account & Technical',
    question: 'How do I update my details?',
    answer:
      'Email us with your registered email and the changes needed.'
  },
  {
    id: 'tech-3',
    category: 'Account & Technical',
    question: 'What resume file formats are supported?',
    answer:
      'PDF, DOC, and DOCX files are supported when submitting your application or CV.'
  },
  {
    id: 'tech-4',
    category: 'Account & Technical',
    question: 'Is my personal and enquiry data kept confidential?',
    answer:
      'Yes. Information shared via our forms is used solely to process your enquiry or application.'
  }
];

