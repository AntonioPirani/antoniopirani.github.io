/**
 * Content of the About me page.
 */
export const about = {
  photo: '/images/photo.jpeg',
  photoAlt: 'Antonio Pirani, portrait',

  /**
   * Fields on the passport card, in order.
   * value: a string, or a list of strings shown on separate lines.
   * wide: true makes the field span the full width of the card.
   */
  passport: [
    { label: 'Name', value: 'Antonio Pirani' },
    { label: 'Role', value: 'Software developer' },
    { label: 'Location', value: 'Klagenfurt, Austria' },
    { label: 'Nationality', value: 'Italian' },
    {
      label: 'Studies',
      value: ['MSc Game Studies and Engineering', 'BEng Computer and Automation Engineering'],
      wide: true,
    },
    { label: 'Languages', value: 'Italian · English (C1) · German (A2)', wide: true },
  ],

  cv: {
    file: '/cv/Pirani_Antonio_CV.pdf',
    info: '',
  },

  bio: [
    "I'm a software engineer with a background in Computer and Automation Engineering, finishing my MSc in Game Studies and Engineering at the University of Klagenfurt in January 2027.",
    "I like building software people actually use: a control panel that let non-technical colleagues run an autonomous robot, a company's first document management system, and games that ship on mobile. Right now I'm most excited about AI: my master's thesis brings LLMs into games, and I use AI coding tools every day.",
  ],

  skills: [
    { group: 'Programming languages', items: ['Java', 'JavaScript', 'C++', 'Python', 'C#', 'PHP', 'Dart', 'Swift'] },
    { group: 'Frameworks & libraries', items: ['Spring Boot', '.NET', 'Qt / PyQt', 'Flutter', 'React', 'Vite', 'Node.js', 'Laravel', 'jQuery', 'Unity'] },
    { group: 'Databases', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB'] },
    { group: 'Tools', items: ['Git', 'Maven', 'Docker', 'Linux', 'Postman', 'Power BI', 'IntelliJ IDEA', 'Visual Studio'] },
    { group: 'AI & LLMs', items: ['LLM API integration', 'Prompt engineering', 'Claude Code', 'GitHub Copilot'] },
    { group: 'Methods', items: ['OOP', 'REST APIs', 'Agile', 'Multithreading', 'Performance testing'] },
  ],

  experience: [
    {
      role: 'Game Development Intern',
      place: 'PerformanceX',
      location: 'Copenhagen, Denmark',
      dates: 'Mar 2026 – May 2026',
      summary: 'Built a bilingual multi-platform sport game in Unity (C#), from modular UI and animation systems to performance testing, and took it production-ready on mobile.',
    },
    {
      role: 'Software Developer',
      place: 'German Plast',
      location: 'Ancona, Italy',
      dates: 'Jan 2024 – Sep 2024',
      summary: 'Created the company’s first digital document management system (C# .NET, Docker, REST), automated Excel and Access workflows, and built Power BI dashboards.',
    },
    {
      role: 'Software Developer Intern',
      place: 'IDEA COOP',
      location: 'Ancona, Italy',
      dates: 'Oct 2023 – Dec 2023',
      summary: 'Designed a PyQt5 control panel for an autonomous mobile robot with ROS, real-time sensor graphs, and safe settings for non-technical users.',
    },
  ],

  education: [
    {
      role: 'MSc Game Studies and Engineering',
      place: 'Alpen-Adria-Universität Klagenfurt',
      location: 'Klagenfurt, Austria',
      dates: 'Oct 2024 – present',
      summary: 'Software engineering, AI & LLM integration, HCI, computer graphics. Thesis on LLM-powered NPCs.',
    },
    {
      role: 'BEng Computer and Automation Engineering (110/110)',
      place: 'Università Politecnica delle Marche',
      location: 'Ancona, Italy',
      dates: 'Sep 2020 – Feb 2024',
      summary: 'Computer science, object-oriented programming, software engineering, databases and operating systems; full-stack development with REST APIs, Spring Boot and Laravel. Erasmus+ semester at Fontys Hogescholen, Venlo, Netherlands (Feb – Jul 2023).',
    },
  ],

  languages: [
    { name: 'Italian', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'German', level: 'A2 ' },
  ],

  interests: ['Hiking in nature', 'Solo game development', 'Electronics projects with ESP32 microcontrollers'],
};