export interface Project {
  title: string;
  subtitle?: string;
  role?: string;
  description: string;
  problem?: string;
  solution?: string;
  keyFeatures?: string[];
  technology?: string[];
  result?: string;
  longDescription?: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  category: 'Featured' | 'Client Work' | 'Web Apps' | 'Mobile App' | 'UI/UX';
  badge?: string;
  featured?: boolean;
  rating?: number;
  clientReview?: string;
  features?: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend Development' | 'Digital Marketing' | 'Tools' | 'Other Skills';
  icon: string;
  description?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  website?: string;
  description: string;
  type: 'Internship' | 'Freelance' | 'Client Project';
  current?: boolean;
  technologies: string[];
  responsibilities: string[];
  websiteResponsibilities?: string[];
  marketingResponsibilities?: string[];
}

export interface Certificate {
  title: string;
  organization: string;
  date: string;
  image: string;
  description: string;
  recipient?: string;
  skillsCovered?: string[];
  credentialUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  cgpa?: string;
  certificate?: string;
  details: string[];
}

export interface CampaignMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProfessionalProfile {
  id: 'portfolio' | 'x' | 'behance' | 'hashnode' | 'dev' | 'upwork' | 'facebook' | 'threads' | 'yahoo';
  name: string;
  handle: string;
  category: string;
  description: string;
  url: string;
  accentColor: string;
}

export interface DigitalMarketingProject {
  id: string;
  title: string;
  client: string;
  platform: string;
  badge: string;
  overview: string;
  role: string;
  reportingPeriod?: string;
  platforms: string[];
  objectives: string[];
  responsibilities: string[];
  tools: string[];
  metrics?: CampaignMetric[];
  resultsSummary: string;
  trackedKpis?: string[];
  platformBreakdowns?: {
    name: string;
    subtitle: string;
    highlights: string[];
    metrics?: CampaignMetric[];
    trackedKpis?: string[];
    note?: string;
  }[];
}

export const portfolioData = {
  name: 'Anamika Pandey',
  role: 'Frontend Developer',
  headline: 'Frontend Developer | React.js | JavaScript | Digital Marketing',
  tagline: 'Frontend Developer with practical experience in React.js, JavaScript, HTML5, CSS3 and responsive web development, with additional practical experience in Digital Marketing and advertising campaign management.',
  profileImage: '/profile.png',
  about: {
    greeting: "Hi, I'm Anamika Pandey",
    headline: "Frontend Developer & Digital Marketing Executive",
    bio: "Frontend Developer with practical experience in React.js, JavaScript, HTML5, CSS3 and responsive web development. Also experienced in digital marketing, independently creating and managing Meta Ads and Google Search Ads campaigns. Skilled in website development, campaign creation, audience targeting, budget management and advertising performance analysis.",
    details: "I focus on building responsive, user-friendly React.js applications alongside executing structured Meta Ads and Google Search Ads campaigns.",
    highlights: [
      { label: 'Degree', value: 'MCA Graduate', subtext: 'Galgotias University (7.96 CGPA)', icon: 'GraduationCap' },
      { label: 'Specialization', value: 'Frontend Developer', subtext: 'React.js, JavaScript & Responsive Web', icon: 'Code2' },
      { label: 'Digital Marketing', value: 'Meta Ads & Google Ads', subtext: 'Campaigns, Targeting & Analytics', icon: 'Atom' },
      { label: 'Location', value: 'Delhi, India', subtext: 'Open to Frontend & Digital Roles', icon: 'MapPin' }
    ],
    philosophy: "I translate the meticulous discipline of Classical Dance into architectural code precision—creating web experiences that are aesthetically striking, performant, and reliable."
  },
  
  projects: [
    {
      title: 'Headway Institute',
      subtitle: 'Educational Coaching & Career Guidance Portal',
      description: 'Designed and developed an educational institute website for coaching, career guidance and student enquiries.',
      problem: 'Headway Institute needed a trustworthy, modern web presence to present its diverse school coaching and degree guidance programs and streamline student admission inquiries.',
      solution: 'Built a responsive React.js and TypeScript web application with Tailwind CSS, Framer Motion, and Firebase integration featuring Courses, Admissions, Gallery, and Contact pages with WhatsApp and direct call support.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      technology: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      image: '/headway-institute.jpg',
      github: 'https://github.com/anamika-pandey925/headway-institute',
      live: 'https://www.headwayinstitute.co.in/',
      category: 'Client Work' as const,
      badge: 'Latest Project',
      features: [
        'Responsive educational website development across Courses, Admissions, Gallery and Contact pages',
        'Admission enquiry workflows and Firebase integration',
        'WhatsApp and direct call integration for immediate student support'
      ],
      keyFeatures: [
        'Responsive educational website development across Courses, Admissions, Gallery and Contact pages',
        'Admission enquiry workflows and Firebase integration',
        'WhatsApp and direct call integration for immediate student support'
      ],
      result: 'Successfully launched the official Headway Institute web platform live at www.headwayinstitute.co.in with responsive navigation and streamlined student enquiry workflows.'
    },
    {
      title: 'NeoFound Technologies',
      subtitle: 'Business Technology & Promotion Platform',
      description: 'A professional corporate website for NeoFound Technologies — a company offering IT solutions, digital promotion, business automation, and tender & bid support services for growing companies.',
      problem: 'NeoFound Technologies needed a high-performance, visually modern web presence to effectively showcase their multi-service offerings and attract business clients.',
      solution: 'Designed and developed a sleek, dark-themed multi-section corporate website with service showcases, insights blog, analytics UI widgets, and a professional contact flow.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      technology: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      image: '/neofound-technologies.jpg',
      github: 'https://github.com/anamika-pandey925',
      live: 'https://neofound-technologies.vercel.app/',
      category: 'Client Work' as const,
      badge: 'Client Project',
      rating: 5,
      clientReview: 'A clean, fast, and professional website that perfectly represents our brand and services. Highly impressed with the quality and attention to detail!',
      features: [
        'Multi-service showcase covering IT Solutions, Digital Promotion, Business Automation, and Tender & Bid Support',
        'Real-time analytics dashboard UI with IT stack status, workflow sync metrics, and promotion pipeline indicators',
        'Insights blog section with category filters (Technology, Digital Promotion, Automation, Tender & Bid)'
      ],
      keyFeatures: [
        'Multi-service showcase covering IT Solutions, Digital Promotion, Business Automation, and Tender & Bid Support',
        'Real-time analytics dashboard UI with IT stack status, workflow sync metrics, and promotion pipeline indicators',
        'Insights blog section with category filters (Technology, Digital Promotion, Automation, Tender & Bid)'
      ],
      result: 'Delivered a polished, production-ready corporate website for NeoFound Technologies, live on Vercel with fast performance and a modern dark design system.'
    },
    {
      title: 'Step Up Dance Academy',
      subtitle: 'Client Website & Class Portal',
      role: 'Frontend Developer',
      description: 'Developed a responsive website for a dance academy to showcase its services, classes and academy information.',
      problem: 'The academy needed an organized online presence to showcase diverse dance genres, schedule details, and capture student enrollment inquiries.',
      solution: 'Developed the website using React.js, Tailwind CSS, and Firebase integration with responsive user interfaces and user-friendly navigation.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase'],
      technology: ['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase'],
      image: '/step-up-dance.jpg',
      github: 'https://github.com/anamika-pandey925/step-up-dance-academy',
      live: 'https://www.stepupdanceacademy.co.in/',
      category: 'Client Work' as const,
      badge: 'Client Project',
      rating: 5,
      clientReview: 'Anamika created a stunning, highly responsive site for our dance academy. It is fast, beautifully structured, and has significantly boosted our student registrations!',
      features: [
        'Developed the website using React.js with responsive user interfaces',
        'Styled with Tailwind CSS for user-friendly navigation and responsive layouts',
        'Integrated Firebase functionality for student inquiry capture'
      ],
      keyFeatures: [
        'Developed the website using React.js with responsive user interfaces',
        'Styled with Tailwind CSS for user-friendly navigation and responsive layouts',
        'Integrated Firebase functionality for student inquiry capture'
      ],
      result: 'Successfully launched the client website, enabling prospective students to easily browse courses and submit registrations.'
    },
    {
      title: 'MithilaKitchen Mobile App',
      subtitle: 'Cross-Platform Food Ordering Application',
      description: 'A mobile food ordering application built with React Native, Expo, and Firebase. Features cuisine exploration, cart management, real-time live order tracking, and Razorpay payment gateway integration.',
      problem: 'Regional food delivery services needed a modern cross-platform mobile application supporting interactive menus, cart management, and seamless payments.',
      solution: 'Built a cross-platform mobile application utilizing React Native and Expo Router, connecting Firebase for authentication and Razorpay for payment workflows.',
      tech: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Razorpay SDK'],
      technology: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Razorpay SDK'],
      image: '/mithila-home.jpg',
      github: 'https://github.com/anamika-pandey925/MithilaKitchen-mobile-app',
      live: 'https://github.com/anamika-pandey925/MithilaKitchen-mobile-app',
      category: 'Mobile App' as const,
      badge: 'Client App',
      rating: 5,
      clientReview: 'Anamika built an exceptionally smooth and reliable food ordering app. The real-time tracking and Razorpay payment gateway work flawlessly. Incredibly professional work! - Mr. Shivam Jha',
      features: [
        'Dynamic multi-category dish catalog with dietary filters and customization add-ons',
        'Secure Razorpay payment gateway checkout with instant transaction verification',
        'Live order status tracking and push notification feedback'
      ],
      keyFeatures: [
        'Dynamic multi-category dish catalog with dietary filters and customization add-ons',
        'Secure Razorpay payment gateway checkout with instant transaction verification',
        'Live order status tracking and push notification feedback'
      ],
      result: 'Delivered a production-ready mobile application with full authentication, cart persistence, and secure transaction handling.'
    },
    {
      title: 'SURAKSHA – Women Safety Platform',
      subtitle: 'Safety, Awareness & Community Hub',
      description: 'A dedicated safety web application providing SOS alert triggers, geo-location sharing simulations, legal awareness resources, and verified helpline directories.',
      problem: 'Women facing distress situations require quick, single-click access to emergency alerts, support contacts, and legal empowerment guidelines.',
      solution: 'Constructed an emergency safety hub featuring rapid SOS triggers, quick-exit privacy buttons, helpline contact lists, and curated safety rights articles.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5'],
      technology: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5'],
      image: '/women-safety.png',
      github: 'https://github.com/anamika-pandey925/suraksha-womens-safety-empowerment',
      live: 'https://suraksha-womens-safety-empowerment.vercel.app/',
      category: 'Web Apps' as const,
      badge: 'Social Impact',
      features: [
        'Instant one-click SOS safety trigger and emergency contact alert simulations',
        'Curated women rights knowledgebase, helpline numbers, and nearby support centers',
        'Discreet quick-exit privacy feature for emergency user protection'
      ],
      keyFeatures: [
        'Instant one-click SOS safety trigger and emergency contact alert simulations',
        'Curated women rights knowledgebase, helpline numbers, and nearby support centers',
        'Discreet quick-exit privacy feature for emergency user protection'
      ],
      result: 'Engineered an accessible web platform providing essential safety resources and emergency simulation capabilities.'
    },
    {
      title: 'AI Resume Builder & Portfolio',
      subtitle: 'Dynamic PDF Generator & Developer Showcase',
      description: 'An interactive portfolio and resume builder web application built with React, TypeScript, and Tailwind CSS. Features dynamic PDF generation, custom theming, and responsive layout systems.',
      problem: 'Developers and job seekers need a seamless, interactive way to showcase real-world projects and export styled, clean resume PDFs on the fly.',
      solution: 'Engineered a full-featured single-page developer platform with live client-side PDF compilation, dark/light theme switching, and smooth section transitions.',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      technology: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      image: '/ai-resume.png',
      github: 'https://github.com/anamika-pandey925/Personal-Portfolio-Webpage',
      live: 'https://anamika-pandey-portfolio.netlify.app',
      category: 'Web Apps' as const,
      badge: 'Featured App',
      features: [
        'Client-side vector PDF resume compilation using jsPDF and html2canvas',
        'Responsive interactive component suite with fluid micro-interactions',
        'Verified credential modal viewers and GitHub telemetry integration'
      ],
      keyFeatures: [
        'Client-side vector PDF resume compilation using jsPDF and html2canvas',
        'Responsive interactive component suite with fluid micro-interactions',
        'Verified credential modal viewers and GitHub telemetry integration'
      ],
      result: 'Deployed a responsive, high-performance portfolio application with instant resume export capabilities.'
    },
    {
      title: 'Interactive Quiz Application',
      subtitle: 'Skill Testing & Assessment Platform',
      description: 'A dynamic online quiz platform featuring real-time countdown timer controls, progress tracking indicators, categorized question banks, and detailed score breakdown analytics.',
      problem: 'Students and learners needed an engaging, timed self-assessment interface with immediate performance breakdown and answer reviews.',
      solution: 'Created an interactive JavaScript assessment platform with timer hooks, stateful question sequences, and score calculation engines.',
      tech: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
      technology: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
      image: '/interactive-quiz.png',
      github: 'https://github.com/anamika-pandey925/INTERACTIVE-QUIZ-APPLICATION',
      live: 'https://anamika-pandey925.github.io/INTERACTIVE-QUIZ-APPLICATION/',
      category: 'Web Apps' as const,
      badge: 'Web App',
      features: [
        'Timed question rounds with visual urgency indicators and instant score calculation',
        'Detailed answer analysis review with explanation breakdowns at completion',
        'Clean, accessible keyboard navigation and mobile-first responsive layout'
      ],
      keyFeatures: [
        'Timed question rounds with visual urgency indicators and instant score calculation',
        'Detailed answer analysis review with explanation breakdowns at completion',
        'Clean, accessible keyboard navigation and mobile-first responsive layout'
      ],
      result: 'Deployed a lightweight, responsive testing web app that delivers instant feedback without external server dependencies.'
    },
    {
      title: 'E-Learning Platform UI',
      subtitle: 'Course Portal & Student Dashboard',
      description: 'A modern online learning portal UI featuring interactive course catalogs, filterable modules, student progress dashboards, video lesson players, and sidebar navigations.',
      problem: 'Online learning platforms often present cluttered course hierarchies that hinder student focus and curriculum navigation.',
      solution: 'Designed an intuitive, modular course dashboard with clear module progress indicators, video lesson frames, and dark/light adaptive components.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Modern UI/UX'],
      technology: ['HTML5', 'CSS3', 'JavaScript', 'Modern UI/UX'],
      image: '/elearning-platform.png',
      github: 'https://github.com/anamika-pandey925/E-LEARNING-PLATFORM-UI',
      live: 'https://e-learning-platform-ui-omega.vercel.app/',
      category: 'UI/UX' as const,
      badge: 'UI/UX Design',
      features: [
        'Modular course curriculum drawer with active chapter progress indicators',
        'Filterable course search with difficulty rating and instructor badges',
        'Adaptive card components and smooth micro-interactions'
      ],
      keyFeatures: [
        'Modular course curriculum drawer with active chapter progress indicators',
        'Filterable course search with difficulty rating and instructor badges',
        'Adaptive card components and smooth micro-interactions'
      ],
      result: 'Constructed an aesthetic, accessible learning portal interface with responsive layouts across mobile and desktop.'
    }
  ] as Project[],

  skills: [
    // Frontend Development
    { name: 'React.js', category: 'Frontend Development', icon: 'react', description: 'Functional components, hooks, state management, and modular UI architecture' },
    { name: 'JavaScript (ES6+)', category: 'Frontend Development', icon: 'javascript', description: 'Modern ES6+ syntax, asynchronous programming, DOM APIs, and interactive logic' },
    { name: 'HTML5', category: 'Frontend Development', icon: 'html', description: 'Semantic markup, clean document structure, and modern web standards' },
    { name: 'CSS3', category: 'Frontend Development', icon: 'css', description: 'Flexbox, CSS Grid, media queries, animations, and custom properties' },
    { name: 'Tailwind CSS', category: 'Frontend Development', icon: 'tailwind', description: 'Utility-first styling, responsive breakpoints, and consistent UI systems' },
    { name: 'TypeScript (Basic)', category: 'Frontend Development', icon: 'typescript', description: 'Typed props, interfaces, and structured React component development' },
    { name: 'Vite', category: 'Frontend Development', icon: 'vite', description: 'Fast frontend build tooling and local development workflow' },

    // Digital Marketing
    { name: 'Meta Ads', category: 'Digital Marketing', icon: 'meta', description: 'Creating and managing paid campaigns across Facebook and Instagram placements' },
    { name: 'Google Ads (Search Campaigns)', category: 'Digital Marketing', icon: 'googleads', description: 'Search campaign creation, keyword targeting, and educational course promotion' },
    { name: 'Lead Generation', category: 'Digital Marketing', icon: 'leadgen', description: 'Lead generation and WhatsApp messaging campaigns for student enquiries' },
    { name: 'Campaign Management', category: 'Digital Marketing', icon: 'campaign', description: 'Campaign objectives, budget management, ad creatives, and ongoing optimization' },
    { name: 'Audience Targeting', category: 'Digital Marketing', icon: 'target', description: 'Audience segmentation and geographic location targeting for ad sets' },
    { name: 'Performance Analysis', category: 'Digital Marketing', icon: 'analytics', description: 'Monitoring impressions, reach, clicks, CTR, CPC, and advertising expenditure' },

    // Tools
    { name: 'VS Code', category: 'Tools', icon: 'vscode', description: 'Primary code editor with extensions, debugging, and formatting workflow' },
    { name: 'Git', category: 'Tools', icon: 'git', description: 'Version control, branching, committing, and code history management' },
    { name: 'GitHub', category: 'Tools', icon: 'github', description: 'Repository hosting, collaboration, and CI/CD deployment integration' },
    { name: 'Postman', category: 'Tools', icon: 'postman', description: 'REST API request testing, payload inspection, and endpoint verification' },
    { name: 'Canva', category: 'Tools', icon: 'canva', description: 'Designing promotional ad creatives and visual campaign assets' },
    { name: 'Excel', category: 'Tools', icon: 'excel', description: 'Tracking campaign metrics, spend reporting, and performance analysis' },
    { name: 'Vercel', category: 'Tools', icon: 'vercel', description: 'Production frontend deployment, custom domains, and preview builds' },
    { name: 'Netlify', category: 'Tools', icon: 'netlify', description: 'Static and SPA hosting with continuous Git deployment' },

    // Other Skills
    { name: 'Responsive Web Design', category: 'Other Skills', icon: 'layout', description: 'Mobile, tablet, and desktop layouts with cross-device visual consistency' },
    { name: 'REST APIs', category: 'Other Skills', icon: 'api', description: 'Asynchronous data fetching, JSON handling, and error state management' },
    { name: 'Firebase', category: 'Other Skills', icon: 'firebase', description: 'Database, form inquiry backend services, and web app integration' },
    { name: 'UI/UX Fundamentals', category: 'Other Skills', icon: 'uiux', description: 'Usability, visual hierarchy, clean layouts, and user-friendly interfaces' }
  ] as SkillItem[],

  internships: [
    {
      role: 'Freelance Web Developer',
      company: 'Self-Employed',
      period: 'Sep 2023 – Present',
      location: 'Delhi, India',
      description: 'Designing and building high-performance responsive web applications and landing pages for diverse clients, implementing modern styling and smooth animations.',
      type: 'Freelance',
      current: true,
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
      responsibilities: [
        'Transformed Figma designs into pixel-perfect, accessible, and responsive codebases',
        'Optimized frontend assets, code structure, and metadata across client deliveries',
        'Collaborated directly with clients to gather requirements, iterate on prototypes, and deliver on schedule'
      ]
    },
    {
      role: 'Client Website Developer & Digital Marketing Executive',
      company: 'Headway Institute & Coaching Centre',
      period: 'June 2026 – Present',
      location: 'Bahadurgarh, Haryana',
      website: 'https://www.headwayinstitute.co.in/',
      description: 'Designed and developed the official coaching and career guidance website and currently manage digital marketing activities, including Meta Ads and Google Search Ads campaigns.',
      type: 'Client Project',
      current: true,
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Meta Ads Manager', 'Google Ads', 'Canva', 'Excel'],
      websiteResponsibilities: [
        'Designed and developed a responsive educational website',
        'Built Courses, Admissions, Gallery and Contact pages',
        'Created admission enquiry forms and student enquiry workflows',
        'Integrated Firebase services',
        'Added WhatsApp enquiry and direct call functionality',
        'Developed responsive layouts for mobile, tablet and desktop devices'
      ],
      marketingResponsibilities: [
        'Independently created and managed Meta Ads campaigns',
        'Managed Facebook and Instagram advertising campaigns',
        'Created lead generation and WhatsApp messaging campaigns',
        'Planned audience targeting and location targeting',
        'Managed campaign budgets and advertising creatives',
        'Created and managed Google Search Ads campaigns',
        'Worked on educational course promotion and keyword targeting',
        'Monitored impressions, reach, clicks, CTR, CPC and advertising expenditure',
        'Analysed campaign reports and monitored advertising performance'
      ],
      responsibilities: [
        'Designed and developed a responsive educational website (Courses, Admissions, Gallery & Contact pages) with Firebase, admission enquiry forms, WhatsApp enquiry, and direct call functionality',
        'Independently created and managed Meta Ads (Facebook & Instagram lead generation and WhatsApp messaging) and Google Search Ads campaigns for educational course promotion',
        'Planned audience and location targeting, managed budgets and ad creatives, and monitored impressions, reach, clicks, CTR, CPC, and advertising expenditure'
      ]
    },
    {
      role: 'Client Website Developer',
      company: 'NeoFound Technologies',
      period: 'Oct 2026',
      location: 'Remote',
      description: 'Designed and developed a modern corporate website for NeoFound Technologies showcasing IT solutions, digital promotion, business automation, and tender & bid support services.',
      type: 'Client Project',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      responsibilities: [
        'Engineered a multi-section corporate platform covering IT Solutions, Digital Promotion, Business Automation, and Tender & Bid Support',
        'Built interactive analytics UI widgets and a category-filtered Insights blog section',
        'Optimized frontend performance, responsive cross-device layouts, and client contact workflows'
      ]
    },
    {
      role: 'Web Development Intern (Frontend)',
      company: 'Labmentix Pvt. Ltd',
      period: 'Sep 2025 – Oct 2025',
      location: 'Remote',
      description: 'Engineered responsive, dynamic React components for core web applications. Collaborated on REST API integration, state management logic, and polished Tailwind CSS layouts.',
      type: 'Internship',
      technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'REST APIs', 'Git'],
      responsibilities: [
        'Developed reusable, modular React components for internal web applications',
        'Integrated asynchronous REST endpoints with structured error handling and loading indicators',
        'Implemented cross-browser responsive layouts adhering to modern web accessibility standards'
      ]
    },
    {
      role: 'Client Website Developer',
      company: 'Step Up Dance Academy',
      period: 'Aug 2025 – Sep 2025',
      location: 'UP, India',
      description: 'Architected and deployed a modern interactive web portal featuring branch directories, choreography highlights, inquiry registration, and trainer schedules.',
      type: 'Client Project',
      technologies: ['React.js', 'Firebase', 'Tailwind CSS', 'Responsive UI'],
      responsibilities: [
        'Designed end-to-end user interface with intuitive navigation and mobile-first experience',
        'Integrated Firebase backend services for student inquiry capture and dynamic updates',
        'Delivered clean, optimized frontend code with smooth transitions and fast page rendering'
      ]
    },
    {
      role: 'Frontend Development Intern',
      company: 'CODTECH IT SOLUTIONS',
      period: 'Feb 2025 – Mar 2025',
      location: 'Remote',
      description: 'Completed an intensive frontend internship focusing on React.js application architectures, responsive component design, and custom form validation workflows.',
      type: 'Internship',
      technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
      responsibilities: [
        'Built interactive dashboard layouts with responsive state-driven components',
        'Constructed custom validated forms with real-time feedback and accessibility attributes',
        'Collaborated via Git/GitHub version control workflows in agile sprint cycles'
      ]
    }
  ] as ExperienceItem[],

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Galgotias University',
      period: '2024 – 2026',
      location: 'Greater Noida, UP',
      grade: 'CGPA: 7.96',
      cgpa: '7.96 / 10',
      certificate: '/gradecard_mca.png',
      details: [
        'Graduated with Master of Computer Applications (MCA) from School of Computing Science & Engineering',
        'Advanced coursework in Data Structures & Algorithms, Modern Web Frameworks, Database Systems, and Cloud Architectures',
        'Secured a strong CGPA of 7.96 / 10 across all academic semesters'
      ]
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Bharati Vidyapeeth (Deemed to be University), Pune',
      period: '2020 – 2023',
      location: 'New Delhi, India',
      grade: 'A Grade (CGPA: 8.28)',
      cgpa: '8.28 / 10',
      certificate: '/degree_bca.jpg',
      details: [
        'Graduated with First Class with Distinction (A Grade), securing CGPA 8.28 in September 2023',
        'Rigorous foundation in Object-Oriented Programming, Database Management (RDBMS), Frontend Web Technologies, and Software Engineering'
      ]
    },
    {
      degree: 'Senior Secondary Certificate Examination (Class XII)',
      institution: 'Rajkiya Pratibha Vikas Vidyalaya, Paschim Vihar A-6 (CBSE)',
      period: '2020',
      location: 'New Delhi, India',
      certificate: '/cert_12th.jpg',
      details: [
        'Successfully completed Senior School Certificate Examination under CBSE in 2020',
        'Attended RPVV Paschim Vihar A-6—a selective specialized school renowned for academic excellence across Delhi'
      ]
    },
    {
      degree: 'Secondary School Examination (Class X)',
      institution: 'Rajkiya Pratibha Vikas Vidyalaya, Paschim Vihar A-6 (CBSE)',
      period: '2018',
      location: 'New Delhi, India',
      certificate: '/cert_10th.jpg',
      details: [
        'Completed Secondary School Examination under CBSE in 2018 with strong academic standing in Mathematics, Science, and English'
      ]
    }
  ] as EducationItem[],

  certificates: [
    {
      title: 'AI Tools & Claude Workshop',
      organization: 'be10x',
      recipient: 'Anamika',
      date: '12 December 2026',
      image: '/certificates/be10x-ai-tools-claude-workshop.jpg',
      description: 'Certificate of Completion awarded for successfully completing the AI Tools & Claude Workshop.',
      skillsCovered: [
        'AI-powered presentations',
        'AI-based data analysis',
        'AI-assisted coding and debugging'
      ]
    },
    {
      title: 'Web Development Internship Certificate',
      organization: 'LABMENTIX PVT. LTD',
      date: 'Sep 2025 – Oct 2025',
      image: '/cert_labmentix.jpg',
      description: 'Awarded for core frontend code contributions and reliable service during the Web Development Internship.'
    },
    {
      title: 'Frontend Web Development Internship',
      organization: 'CODTECH IT SOLUTIONS',
      date: 'Feb 2025 – Mar 2025',
      image: '/cert_codtech_intern.png',
      description: 'Successfully completed professional internship focusing on React.js component architectures and responsive layouts.'
    },
    {
      title: 'Hackathon Excellence Certificate',
      organization: 'CODTECH IT SOLUTIONS',
      date: 'Jan 2025',
      image: '/cert_codtech_hackathon.png',
      description: 'Recognized for creative problem-solving, active technical contribution, and rapid frontend prototyping in the hackathon.'
    },
    {
      title: 'Project Training Completion',
      organization: 'SHREE LAXMI INDUSTRIES',
      date: 'Aug 2025 – Sep 2025',
      image: '/cert_sli.jpg',
      description: 'Industrial project training completion in web systems engineering, implementing live frontend interfaces.'
    },
    {
      title: 'SQL Joins & Relational Queries',
      organization: 'CUVETTE TECH',
      date: 'Oct 2025',
      image: '/cert_cuvette_sql.png',
      description: 'Advanced SQL queries and relational database concepts certification conducted by IIT alumni and data architects.'
    }
  ] as Certificate[],

  contact: {
    email: 'anamika758287@gmail.com',
    yahooEmail: 'anamikapandey08@yahoo.com',
    phone: '+91 8799735545',
    whatsapp: 'https://wa.me/918799735545',
    whatsappNumber: '+91 8799735545',
    location: 'Delhi, India',
    status: 'Available for Frontend Developer Opportunities'
  },

  socialLinks: {
    portfolio: 'https://anamika-portfolio-navy.vercel.app/',
    linkedin: 'https://www.linkedin.com/in/anamika-pandey-96598b228/',
    github: 'https://github.com/anamika-pandey925',
    leetcode: 'https://leetcode.com/u/Anamaika/',
    instagram: 'https://www.instagram.com/buildwithanamika/',
    instagramHandle: '@BUILDWITHANAMIKA',
    whatsapp: 'https://wa.me/918799735545',
    x: 'https://x.com/AnamikaPan93557',
    behance: 'https://www.behance.net/anamikapandey23',
    hashnode: 'https://hashnode.com/@anamikapandey',
    dev: 'https://dev.to/anamikapandey925',
    upwork: 'https://www.upwork.com/freelancers/~01de3b77f57e70063d',
    facebook: 'https://www.facebook.com/share/1ANbGnEAkv/',
    threads: 'https://www.threads.com/@buildwithanamika',
    yahooMail: 'mailto:anamikapandey08@yahoo.com'
  },

  professionalProfiles: [
    {
      id: 'portfolio',
      name: 'Portfolio',
      handle: 'anamika-portfolio-navy.vercel.app',
      category: 'Personal Website',
      description: 'Live interactive developer & digital marketing portfolio showcasing client work, case studies, and resumes.',
      url: 'https://anamika-portfolio-navy.vercel.app/',
      accentColor: '#06B6D4'
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      handle: '@AnamikaPan93557',
      category: 'Social & Updates',
      description: 'Sharing frontend development learnings, UI builds, tech insights, and digital project updates.',
      url: 'https://x.com/AnamikaPan93557',
      accentColor: '#E2E8F0'
    },
    {
      id: 'behance',
      name: 'Behance',
      handle: 'anamikapandey23',
      category: 'Design & Case Studies',
      description: 'Visual UI/UX showcases, responsive interface presentations, and creative project case studies.',
      url: 'https://www.behance.net/anamikapandey23',
      accentColor: '#1769FF'
    },
    {
      id: 'hashnode',
      name: 'Hashnode',
      handle: '@anamikapandey',
      category: 'Technical Blog',
      description: 'Long-form engineering articles, React & TypeScript guides, and web architecture notes.',
      url: 'https://hashnode.com/@anamikapandey',
      accentColor: '#2962FF'
    },
    {
      id: 'dev',
      name: 'DEV Community',
      handle: '@anamikapandey925',
      category: 'Developer Articles',
      description: 'Practical frontend tutorials, web development walkthroughs, and community discussions.',
      url: 'https://dev.to/anamikapandey925',
      accentColor: '#38BDF8'
    },
    {
      id: 'upwork',
      name: 'Upwork',
      handle: 'Freelancer Profile',
      category: 'Client Freelancing',
      description: 'Available for freelance React.js frontend development, responsive websites, and Meta/Google Ads campaigns.',
      url: 'https://www.upwork.com/freelancers/~01de3b77f57e70063d',
      accentColor: '#14A800'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'Anamika Pandey',
      category: 'Social Profile',
      description: 'Connect on Facebook for digital marketing updates, project announcements, and community engagement.',
      url: 'https://www.facebook.com/share/1ANbGnEAkv/',
      accentColor: '#1877F2'
    },
    {
      id: 'threads',
      name: 'Threads',
      handle: '@buildwithanamika',
      category: 'Build in Public',
      description: 'Short-form thoughts on frontend engineering, UI design tips, and building real-world web products.',
      url: 'https://www.threads.com/@buildwithanamika',
      accentColor: '#E2E8F0'
    },
    {
      id: 'yahoo',
      name: 'Yahoo Mail',
      handle: 'anamikapandey08@yahoo.com',
      category: 'Direct Email',
      description: 'Reach out directly via Yahoo Mail for project inquiries, collaborations, and professional opportunities.',
      url: 'mailto:anamikapandey08@yahoo.com',
      accentColor: '#6001D2'
    }
  ] as ProfessionalProfile[],

  achievements: [
    {
      title: 'Client Project Success',
      subtitle: 'Step Up Dance Academy & MithilaKitchen',
      description: 'Delivered client-approved web and mobile platforms with clean code and reliable performance.'
    },
    {
      title: 'Hackathon Technical Recognition',
      subtitle: 'CODTECH IT Solutions',
      description: 'Awarded excellence certificate for agile frontend prototyping and creative problem-solving.'
    },
    {
      title: 'Classical Dance to Code Discipline',
      subtitle: 'Artistic Discipline & Precision',
      description: 'Translating rigorous classical dance timing, discipline, and attention to detail into structured, reliable software.'
    }
  ],

  digitalMarketingProjects: [
    {
      id: 'headway-meta-ads',
      title: 'Headway Institute – Meta Ads Campaign Management',
      client: 'Headway Institute & Coaching Centre',
      platform: 'Meta Ads Manager (Facebook & Instagram)',
      badge: 'Meta Ads Case Study',
      overview:
        'Independently created and managed Meta Ads campaigns across Facebook and Instagram for Headway Institute, focusing on lead generation and WhatsApp messaging campaigns through structured audience targeting, budget management, and ad creative management.',
      role: 'Client Website Developer & Digital Marketing Executive',
      reportingPeriod: 'November 2 – December 1, 2026',
      platforms: ['Meta Ads Manager', 'Facebook', 'Instagram', 'WhatsApp Messaging'],
      objectives: [
        'Lead Generation Campaigns',
        'WhatsApp Messaging Campaigns',
        'Audience & Location Targeting',
        'Budget & Ad Creative Management'
      ],
      responsibilities: [
        'Campaign creation and management across Facebook and Instagram',
        'Audience targeting and geographic location targeting for course enquiries',
        'Budget management, ad creative management, and campaign optimization',
        'Lead generation and WhatsApp messaging campaign execution',
        'Campaign performance analysis tracking CTR, CPC, impressions, reach, clicks, and spend'
      ],
      tools: [
        'Meta Ads Manager',
        'Facebook Ads',
        'Instagram Ads',
        'WhatsApp Business Ads',
        'Canva',
        'Excel'
      ],
      metrics: [
        {
          label: 'Reporting Period',
          value: 'Nov 2 – Dec 1, 2026',
          note: 'Verified campaign window'
        },
        {
          label: 'Reported Impressions',
          value: '139,033',
          note: 'Actual reported Meta data'
        },
        {
          label: 'Reported Ad Spend',
          value: '₹8,404.70',
          note: 'Managed campaign budget'
        }
      ],
      trackedKpis: ['CTR', 'CPC', 'Impressions', 'Reach', 'Clicks'],
      resultsSummary:
        'Delivered 139,033 reported impressions within ₹8,404.70 reported ad spend during November 2 – December 1, 2026 across Facebook and Instagram lead generation and WhatsApp messaging campaigns, analyzed via CTR, CPC, impressions, and reach.'
    },
    {
      id: 'headway-google-search-ads',
      title: 'Headway Institute – Google Search Ads Campaign Management',
      client: 'Headway Institute & Coaching Centre',
      platform: 'Google Ads (Search Campaigns)',
      badge: 'Google Search Ads Case Study',
      overview:
        'Independently created and managed Google Search Ads campaigns for Headway Institute to promote educational courses and capture high-intent student search queries through keyword targeting, structured ad copy, budget management, and performance analysis.',
      role: 'Client Website Developer & Digital Marketing Executive',
      platforms: ['Google Ads', 'Google Search Campaigns'],
      objectives: [
        'Educational Course Promotion',
        'Search Campaign Creation & Setup',
        'Keyword & Audience Targeting',
        'Campaign Performance Analysis'
      ],
      responsibilities: [
        'Google Search campaign creation, setup, and active management',
        'Keyword targeting and audience/location configuration for coaching courses',
        'Budget management and search ad creative management',
        'Lead generation support aligned with enquiry workflows',
        'Ongoing campaign performance analysis and report monitoring'
      ],
      tools: [
        'Google Ads',
        'Google Search Campaigns',
        'Keyword Targeting',
        'Excel'
      ],
      resultsSummary:
        'Successfully created, configured, and monitored Google Search Ads campaigns for educational course promotion. Actual available campaign data only is reported — numeric Google Ads figures or unverified conversions are not invented.'
    }
  ] as DigitalMarketingProject[],

  resumeTracks: {
    frontend: {
      id: 'frontend' as const,
      filename: 'Anamika_Pandey_Frontend_Developer_Resume.pdf',
      roleTitle: 'Frontend Developer',
      headline: 'Frontend Developer | React.js | JavaScript (ES6+) | Tailwind CSS | Responsive Web Design',
      summary:
        'Frontend Developer with practical experience in React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, TypeScript, and responsive web development. Experienced in building production client websites, modular component architectures, REST API integrations, Firebase-backed web workflows, and cross-platform mobile interfaces.',
      skillGroups: [
        {
          label: 'Frontend Development',
          items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'TypeScript (Basic)', 'Vite', 'Framer Motion', 'Responsive Web Design']
        },
        {
          label: 'Mobile, Backend & Database',
          items: ['React Native', 'Expo', 'Firebase', 'REST APIs', 'SQL']
        },
        {
          label: 'Tools & Platforms',
          items: ['VS Code', 'Git', 'GitHub', 'Postman', 'Figma', 'Vercel', 'Netlify', 'UI/UX Fundamentals']
        }
      ],
      experienceOverrides: {
        'Headway Institute & Coaching Centre': {
          role: 'Client Website Developer',
          technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
          bullets: [
            'Designed and developed a responsive educational website across Courses, Admissions, Gallery, and Contact pages',
            'Created admission enquiry forms and student enquiry workflows backed by Firebase services',
            'Added WhatsApp enquiry and direct call functionality with responsive layouts across mobile, tablet, and desktop'
          ]
        },
        'NeoFound Technologies': {
          role: 'Client Website Developer',
          technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
          bullets: [
            'Engineered a multi-section corporate web platform covering IT Solutions, Business Automation, and corporate service pages',
            'Built interactive analytics UI widgets and a category-filtered Insights blog section',
            'Optimized frontend performance, responsive cross-device layouts, and client contact workflows'
          ]
        }
      },
      projectOverrides: {
        'NeoFound Technologies': {
          description:
            'A multi-section corporate web application built with React.js, TypeScript, Tailwind CSS, Framer Motion, and Vite featuring interactive analytics UI widgets and a category-filtered Insights blog.'
        }
      }
    },
    digitalMarketing: {
      id: 'digital-marketing' as const,
      filename: 'Anamika_Pandey_Digital_Marketing_Resume.pdf',
      roleTitle: 'Digital Marketing Specialist',
      headline: 'Digital Marketing Specialist | Meta Ads | Facebook & Instagram Ads | Google Search Ads | Lead Generation',
      summary:
        'Digital Marketing Specialist with hands-on experience independently creating, managing, and analyzing Meta Ads (Facebook and Instagram) and Google Search Ads campaigns. Skilled in social media marketing, paid advertising campaigns, lead generation, WhatsApp messaging campaigns, audience and location targeting, budget management, ad creative design, and campaign optimization.',
      skillGroups: [
        {
          label: 'Paid Advertising & Social Media',
          items: [
            'Meta Ads Management',
            'Facebook Ads',
            'Instagram Ads',
            'Google Ads (Search Campaigns)',
            'WhatsApp Business Ads',
            'Social Media Marketing',
            'Paid Advertising Campaigns'
          ]
        },
        {
          label: 'Targeting, Strategy & Growth',
          items: [
            'Lead Generation',
            'WhatsApp Messaging Campaigns',
            'Audience Targeting',
            'Geographic Location Targeting',
            'Keyword Targeting',
            'Educational Course Promotion',
            'Business Growth Strategies'
          ]
        },
        {
          label: 'Optimization, Analytics & Tools',
          items: [
            'Campaign Optimization',
            'Budget Management',
            'Ad Creative Management',
            'Performance Analysis (CTR, CPC, Impressions, Reach, Clicks, Ad Spend)',
            'Canva',
            'Excel'
          ]
        }
      ],
      experience: [
        {
          role: 'Digital Marketing Executive',
          company: 'Headway Institute & Coaching Centre',
          period: 'June 2026 – Present',
          location: 'Bahadurgarh, Haryana',
          type: 'Client Project',
          website: 'https://www.headwayinstitute.co.in/',
          bullets: [
            'Independently created and managed Meta Ads campaigns across Facebook and Instagram advertising placements',
            'Created and managed lead generation and WhatsApp messaging campaigns to drive student enquiries',
            'Planned audience targeting and geographic location targeting for educational course promotion',
            'Managed campaign budgets and designed promotional advertising creatives using Canva',
            'Created and managed Google Search Ads campaigns with structured keyword targeting and ad copy',
            'Monitored impressions, reach, clicks, CTR, CPC, and advertising expenditure, analyzing campaign reports in Excel'
          ],
          tools: ['Meta Ads Manager', 'Facebook Ads', 'Instagram Ads', 'Google Ads', 'WhatsApp Business Ads', 'Canva', 'Excel']
        },
        {
          role: 'Digital Marketing Trainer',
          company: 'Sardar Patel Computer Center',
          period: '6 Months',
          location: 'Nangloi, New Delhi',
          type: 'Teaching & Training',
          bullets: [
            'Taught and trained students in Digital Marketing over a 6-month tenure at Sardar Patel Computer Center, Nangloi',
            'Delivered structured classroom sessions and practical hands-on guidance on social media marketing and paid advertising concepts',
            'Guided learners on campaign setup fundamentals, audience targeting, and practical marketing exercises'
          ],
          tools: ['Digital Marketing Training', 'Social Media Marketing', 'Paid Advertising', 'Campaign Fundamentals']
        }
      ],
      trainingAndCourses: [
        {
          title: '6-Month Digital Marketing Course',
          institution: 'Sardar Patel Computer Center, Nangloi',
          duration: '6 Months',
          details: 'Completed 6-month Digital Marketing training program covering social media marketing, paid ads fundamentals, lead generation, and campaign strategy.'
        }
      ]
    }
  }
};




