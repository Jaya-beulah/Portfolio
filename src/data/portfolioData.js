export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'internship', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const mobileDockLinks = [
  { id: 'home', label: 'Home', icon: 'fas fa-home' },
  { id: 'projects', label: 'Projects', icon: 'fas fa-code-branch' },
  { id: 'skills', label: 'Skills', icon: 'fas fa-layer-group' },
  { id: 'resume', label: 'Resume', icon: 'fas fa-file-alt' },
  { id: 'contact', label: 'Contact', icon: 'fas fa-paper-plane' },
];

export const typingRoles = [
  'Frontend Developer',
  'AI Enthusiast',
  'Computer Science Student',
  'Web Developer',
];

export const heroData = {
  greeting: "Hello, I'm 👋",
  firstName: 'Jaya',
  lastName: 'Beulah J',
  summary:
    'Computer Science Engineering student passionate about Frontend Development, Artificial Intelligence, and building responsive, user-friendly web applications.',
  tags: [
    '⚛️ React.js',
    '💻 HTML5 & CSS3',
    '⚡ JavaScript (ES6+)',
    '🐍 Python & Flask',
    '👁️ OpenCV, MediaPipe & YOLOv8',
    '🤖 Groq AI',
  ],
  resumePdf: 'assets/JAYA BEULAH J.pdf',
  resumeDownloadName: 'Jaya_Beulah_J_Resume.pdf',
  profileImage: 'assets/profile.png',
  quickStats: [
    { value: '8.4', label: 'CGPA' },
    { value: '5', label: 'Projects' },
    { value: '2', label: 'Internships' },
    { value: '2', label: 'Leadership Roles' },
  ],
};

export const socialLinks = [
  {
    name: 'GitHub',
    subtitle: 'View My Projects',
    url: 'https://github.com/Jaya-beulah',
    icon: 'fab fa-github',
  },
  {
    name: 'LinkedIn',
    subtitle: 'Professional Network',
    url: 'https://linkedin.com/in/jaya-beulah-j',
    icon: 'fab fa-linkedin',
  },
  {
    name: 'Instagram',
    subtitle: "Let's Connect",
    url: 'https://instagram.com/beu.beee',
    icon: 'fab fa-instagram',
  },
  {
    name: 'Email',
    subtitle: 'beulahkingston2005@gmail.com',
    url: 'mailto:beulahkingston2005@gmail.com',
    icon: 'fas fa-envelope',
  },
];

export const aboutData = {
  paragraphs: [
    'I am a driven Computer Science & Engineering student specializing in Front-End Web Development, Artificial Intelligence, and Computer Vision. I engineer responsive web applications and integrate real-time AI solutions using React.js, Python, Flask, and modern web standards.',
    'With a strong focus on UI/UX optimization, web accessibility, and high-performance cross-device experiences, I also serve as a student leader coordinating campus recruitment drives and technical community initiatives.',
  ],
  stats: [
    { value: '8.4', label: 'CGPA' },
    { value: '5', label: 'Projects' },
    { value: '2', label: 'Internships' },
    { value: '100%', label: 'Dedication' },
  ],
};

export const educationData = [
  {
    period: '2023 - 2027',
    degree: 'B.Tech Computer Science & Engineering',
    institution: 'Rajiv Gandhi College of Engineering and Technology | Puducherry, India',
    description:
      'Pursuing Bachelor of Technology (B.Tech) in Computer Science and Engineering with a cumulative GPA of 8.4 / 10.0.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Web Technologies',
      'Database Management Systems',
      'Computer Networks',
      'Software Engineering',
    ],
  },
  {
    period: '2022 - 2023',
    degree: 'Higher Secondary Education',
    institution: 'Seventh Day Adventist School',
    description: 'Successfully completed Higher Secondary Education with 74%.',
    coursework: [],
  },
];

export const internshipData = [
  {
    role: 'Web Developer Intern',
    company: 'ShineCraft Technology | Puducherry, India',
    period: 'April 2026 – September 2026',
    icon: 'fa-solid fa-laptop-code',
    bullets: [
      "Architected and developed the company's official corporate web application from scratch using React.js, HTML5, CSS3, and JavaScript (ES6+).",
      'Designed highly accessible, responsive UI/UX components and optimized cross-device rendering across 10+ screen breakpoints.',
      'Collaborated with cross-functional development teams throughout the SDLC to streamline build pipelines and optimize front-end page load performance.',
      'Ensured modern web standards, cross-browser compatibility, and optimal SEO structure throughout all web modules.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'VPS Code Builders | Puducherry, India',
    period: 'July 2025 – August 2025',
    icon: 'fa-solid fa-code',
    bullets: [
      'Built and deployed interactive, fully responsive web interfaces utilizing HTML5, CSS3, and JavaScript.',
      'Implemented modern UI/UX design practices to significantly enhance layout fluidity, user engagement, and site navigation.',
      'Systematically resolved cross-browser rendering bugs, resulting in improved usability across desktop, tablet, and mobile platforms.',
    ],
  },
];

export const projectsData = [
  {
    category: 'Academic Capstone Project',
    title: 'AI-Powered Augmented Object Learning Web App',
    description:
      'Engineered a live webcam video stream web app leveraging YOLOv8 object detection, OpenCV HSV color pipelines, and Groq API to dynamically generate & display contextual learning details with minimal latency.',
    highlights: [],
    techStack: ['Python', 'Flask', 'OpenCV', 'YOLOv8', 'Groq API', 'HTML5/CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Jaya-beulah/object_learning',
    liveUrl: null,
  },
  {
    category: 'Internal Hackathon 2026',
    title: 'Smart Curriculum Web Application',
    description:
      'Demonstrated at Internal Hackathon 2026. An automated curriculum management and smart attendance web application designed to streamline academic records and student performance tracking.',
    highlights: [
      'Demonstrated in Internal Hackathon 2026',
      'Smart Attendance & Record Tracking',
      'Curriculum & Course Workflow Management',
      'Responsive & Secure Web Application',
    ],
    techStack: ['Python', 'Web App', 'Attendance System', 'Automation'],
    githubUrl: 'https://github.com/harish-t24/SMART-ATTENDANCE',
    liveUrl: null,
  },
  {
    category: 'Industry Internship Project',
    title: 'Corporate Web Application – ShineCraft Technology',
    description:
      'Re-architected and modernized the official corporate platform using React.js. Engineered clean reusable component structures, reducing DOM rendering overhead and adhering strictly to WCAG accessibility guidelines.',
    highlights: [],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'WCAG UI/UX'],
    githubUrl: 'https://github.com/Jaya-beulah/shine-craft',
    liveUrl: 'https://shinecrafttechnologies.com/',
    liveLabel: 'Live Site',
  },
  {
    category: 'Personal Project',
    title: 'Daily Bread Website',
    description:
      'Developed and deployed a user-friendly Daily Bread website featuring structured interactive pages, intuitive navigation, and responsive UI/UX across devices.',
    highlights: [],
    techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Design'],
    githubUrl: 'https://github.com/Jaya-beulah/dailybread-website',
    liveUrl: 'https://jaya-beulah.github.io/dailybread-website/',
    liveLabel: 'Live Demo',
  },
  {
    category: 'Academic Project',
    title: 'CampusConnect – Student Service App',
    description:
      'Android-based application centralizing college academic services with modules for timetable, attendance, assignments, notes, faculty info, and announcements.',
    highlights: [],
    techStack: ['Java', 'XML', 'Android Studio', 'SQLite', 'Firebase'],
    githubUrl: 'https://github.com/Jaya-beulah/campus_connect',
    liveUrl: null,
  },
];

export const skillFilters = [
  { id: 'all', label: 'All Skills', icon: 'fas fa-th-large' },
  { id: 'frontend', label: 'Frontend & Web', icon: 'fas fa-code' },
  { id: 'ai', label: 'AI & Computer Vision', icon: 'fas fa-brain' },
  { id: 'tools', label: 'Tools & Systems', icon: 'fas fa-tools' },
  { id: 'soft', label: 'Soft Skills & Leadership', icon: 'fas fa-users' },
];

export const skillsData = [
  {
    name: 'React.js',
    subtitle: 'Reusable UI Components & SPAs',
    domain: 'Frontend',
    category: 'frontend',
    icon: 'fab fa-react',
    iconColor: '#61DAFB',
  },
  {
    name: 'JavaScript (ES6+)',
    subtitle: 'Interactive DOM & Async Logic',
    domain: 'Frontend',
    category: 'frontend',
    icon: 'fab fa-js',
    iconColor: '#F7DF1E',
  },
  {
    name: 'HTML5',
    subtitle: 'Semantic & WCAG Accessible Markup',
    domain: 'Web',
    category: 'frontend',
    icon: 'fab fa-html5',
    iconColor: '#E34F26',
  },
  {
    name: 'CSS3 & Responsive UI',
    subtitle: 'Glassmorphism, Grid & Breakpoints',
    domain: 'UI/UX',
    category: 'frontend',
    icon: 'fab fa-css3-alt',
    iconColor: '#1572B6',
  },
  {
    name: 'Python',
    subtitle: 'Web Backends, Automation & AI',
    domain: 'Backend',
    category: 'frontend',
    icon: 'fab fa-python',
    iconColor: '#3776AB',
  },
  {
    name: 'C & Java',
    subtitle: 'Core Programming & OOP Foundations',
    domain: 'Core',
    category: 'frontend',
    icon: 'fas fa-c',
    iconColor: '#A855F7',
  },
  {
    name: 'YOLOv8 Detection',
    subtitle: 'Real-Time Object Recognition',
    domain: 'Vision',
    category: 'ai',
    icon: 'fas fa-crosshairs',
    iconColor: '#EC4899',
  },
  {
    name: 'OpenCV & MediaPipe',
    subtitle: 'Webcam Streams & HSV Pipelines',
    domain: 'Vision',
    category: 'ai',
    icon: 'fas fa-eye',
    iconColor: '#10B981',
  },
  {
    name: 'Groq API Integration',
    subtitle: 'Low-Latency Contextual AI',
    domain: 'GenAI',
    category: 'ai',
    icon: 'fas fa-robot',
    iconColor: '#F59E0B',
  },
  {
    name: 'Flask Microservices',
    subtitle: 'Python APIs & Model Serving',
    domain: 'Backend',
    category: 'ai',
    icon: 'fas fa-flask',
    iconColor: '#38BDF8',
  },
  {
    name: 'Git & GitHub',
    subtitle: 'Version Control & Collaboration',
    domain: 'Workflow',
    category: 'tools',
    icon: 'fab fa-git-alt',
    iconColor: '#F05032',
  },
  {
    name: 'Figma UI/UX',
    subtitle: 'Wireframing & Design Systems',
    domain: 'Design',
    category: 'tools',
    icon: 'fab fa-figma',
    iconColor: '#F24E1E',
  },
  {
    name: 'Linux / GNU Tools',
    subtitle: 'Shell & Open-Source Environments',
    domain: 'Systems',
    category: 'tools',
    icon: 'fab fa-linux',
    iconColor: '#FCC624',
  },
  {
    name: 'Android Studio & Firebase',
    subtitle: 'Mobile Apps & SQLite Storage',
    domain: 'Mobile',
    category: 'tools',
    icon: 'fab fa-android',
    iconColor: '#3DDC84',
  },
  {
    name: 'Leadership & Drive Mgmt',
    subtitle: 'Stakeholder & Event Coordination',
    domain: 'Leadership',
    category: 'soft',
    icon: 'fas fa-user-tie',
    iconColor: '#D4AF37',
  },
  {
    name: 'Technical Communication',
    subtitle: 'Teamwork, Problem Solving & Mentoring',
    domain: 'Soft Skill',
    category: 'soft',
    icon: 'fas fa-comments',
    iconColor: '#A855F7',
  },
];

export const leadershipData = [
  {
    role: 'Placement Student Coordinator',
    org: 'Training & Placement Cell | RGCET',
    period: '2025 – Present',
    icon: 'fas fa-user-graduate',
    bullets: [
      'Served as primary liaison between college administration, corporate recruiters, and 300+ final-year engineering students.',
      'Organized and managed end-to-end logistics for campus recruitment drives, pre-placement talks, written assessments, and technical interview panels.',
      'Assisted students with resume building, interview readiness workshops, and operational drive coordination for visiting tech firms.',
    ],
  },
  {
    role: 'Joint Secretary',
    org: 'Tux GLUG FOSS Club | RGCET',
    period: '2025 – Present',
    icon: 'fab fa-linux',
    bullets: [
      'Spearheaded open-source awareness workshops and technical seminars on FOSS tools and Linux environments.',
      'Collaborated with executive team to organize technical hackathons, coding competitions, and developer bootcamps on modern web tech stacks.',
    ],
  },
];

export const certificationsData = [
  {
    badge: 'ELITE · 4 Credits',
    elite: true,
    icon: 'fas fa-brain',
    title: 'NPTEL Certification',
    course: 'Artificial Intelligence: Concepts and Techniques',
    description:
      'Completed 12-week course from IISc Bangalore (Jul–Oct 2026) with a consolidated score of 66% (Assignments: 25/25).',
    pdfUrl: 'assets/AI_NPTEL.pdf',
  },
  {
    badge: 'NPTEL · Certified',
    elite: false,
    icon: 'fas fa-cloud',
    title: 'NPTEL Certification',
    course: 'Cloud Computing',
    description:
      'Successfully completed NPTEL Cloud Computing certification course with a consolidated score of 68%.',
    pdfUrl: 'assets/CC_Nptel.pdf',
  },
];

export const contactInfo = [
  {
    label: 'Email',
    value: 'beulahkingston2005@gmail.com',
    icon: 'fas fa-envelope',
    href: 'mailto:beulahkingston2005@gmail.com',
  },
  {
    label: 'Phone',
    value: '+91 97919 93111',
    icon: 'fas fa-phone',
    href: 'tel:+919791993111',
  },
  {
    label: 'Location',
    value: 'Puducherry, India',
    icon: 'fas fa-location-dot',
    href: null,
  },
];
