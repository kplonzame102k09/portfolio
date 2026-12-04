/* =========================================================
   DATA — edit everything about your portfolio here.
   One file for all text, links, projects, skills, etc.
   ========================================================= */

const portfolioData = {
  /* ---------- Identity ---------- */
  name: 'Kim Philip Lonzame',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'Web Developer',
    'Backend Developer',
    'Frontend Developer',
  ],
  photo: 'assets/640445867_17960412063052180_5411845088273176888_n.jpg',
  summary: 'I build modern web applications with clean, efficient code and a focus on practical, real-world solutions.',
  email: 'kplonzame.10.2k09@gmail.com',
  location: 'Philippines',
  availability: 'available for opportunities',

  bio: {
    lead: "I'm a <strong>Full Stack Developer</strong> passionate about building modern web applications with clean, efficient code.",
    text: "As a motivated developer eager to launch my career, I focus on creating robust web solutions using Laravel PHP, React, and modern JavaScript. I'm continuously expanding my skill set and building practical projects to demonstrate my capabilities. When I'm not coding, I'm exploring new technologies and contributing to open source projects.",
  },

  /* ---------- Stats ---------- */
  stats: [
    { value: 2, suffix: '+', label: 'projects completed' },
    { value: 10, suffix: '+', label: 'technologies learned' },
  ],

  current: ['Building web applications with Laravel', 'Learning React and TypeScript', 'Expanding backend skills with Node.js'],

  /* ---------- Skills ---------- */
  skills: [
    {
      name: 'Frontend',
      icon: '✓',
      accent: ['#00ff9f', '#0a4a33'],
      items: [
        { name: 'HTML / CSS', pct: 85 },
        { name: 'Vanilla JavaScript', pct: 80 },
        { name: 'TypeScript / React', pct: 70 },
        { name: 'TailwindCSS', pct: 75 },
      ],
    },
    {
      name: 'Backend',
      icon: '⚙',
      accent: ['#00d4ff', '#0a334a'],
      items: [
        { name: 'Laravel / PHP', pct: 80 },
        { name: 'Node.js', pct: 70 },
        { name: 'Python', pct: 65 },
        { name: 'MySQL', pct: 75 },
        { name: 'Oracle', pct: 70 },
      ],
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: 'ojtFinder',
      type: 'Laravel',
      year: '2025',
      accent: ['#00ff9f', '#0a4a33'],
      blurb: 'Online on-the-job training finder platform that helps students discover and apply for OJT opportunities. Features company listings, application tracking, and student-employer matching.',
      tags: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      codeUrl: 'https://github.com/kplonzame102k09/website_ojtfinder',
      demoUrl: 'https://ojtfinder.42web.io',
    },
    {
      title: 'Digitech College Integrated Web Portal',
      type: 'Laravel',
      year: '2025',
      accent: ['#00d4ff', '#0a334a'],
      blurb: 'Comprehensive web portal for Digitech College featuring online enrollment, document requesting system, and grades viewing. Streamlines administrative processes for students and faculty.',
      tags: ['Laravel', 'PHP', 'MySQL', 'TailwindCSS', 'HTML', 'CSS'],
      codeUrl: 'https://github.com/kplonzame102k09/digitech',
      demoUrl: 'https://digitech-portal.freedev.app',
    },
  ],

  /* ---------- Certificates ---------- */
  certificates: [
    {
      title: 'Computer Hardware Basics',
      issuer: 'Cisco Networking Academy',
      date: 'Oct 2026',
      file: 'assets/certificates/computer-hardware-basics.pdf',
    },
    {
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Sep 2026',
      file: 'assets/certificates/data-analytics-essentials.pdf',
    },
    {
      title: 'HTML Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Sep 2026',
      file: 'assets/certificates/html-essentials.pdf',
    },
    {
      title: 'JavaScript Essentials 1',
      issuer: 'Cisco Networking Academy',
      date: 'Aug 2026',
      file: 'assets/certificates/javascript-essentials-1.pdf',
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      date: 'Aug 2026',
      file: 'assets/certificates/introduction-to-cybersecurity.pdf',
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      marker: '→',
      date: '2025 - present',
      role: 'Full Stack Developer (Entry Level)',
      company: 'Projects',
      desc: 'Building practical web applications using Laravel PHP, React, and modern JavaScript. Focused on developing real-world projects to demonstrate full-stack capabilities and continuously expanding technical skills.',
    },
  ],

  /* ---------- Contact channels ---------- */
  channels: [
    { label: 'email', value: 'kplonzame.10.2k09@gmail.com', href: 'mailto:kplonzame.10.2k09@gmail.com' },
    // { label: 'github', value: 'github.com/kplonzame102k09', href: 'https://github.com/kplonzame102k09' },
  ],

  socials: {
    facebook: 'https://www.facebook.com/kimshin112123/',
    email: 'mailto:kplonzame.10.2k09@gmail.com',
  },

  contactQuote: "Let's build something amazing together.",
  contactSub: 'Eager to learn and contribute to meaningful projects. Open to opportunities and collaborations.',
  footerMeta: '© 2026 Kim Philip Lonzame — built with passion and code',
};

/* Expose globally so main.js can use it */
if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
