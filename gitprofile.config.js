// gitprofile.config.js

const config = {
  github: {
    username: 'OIS202', // Your GitHub org/user name. (Required)
    sortBy: 'stars', // stars | updated
    limit: 10, // How many projects to display.
    exclude: {
      forks: false, // Forked projects will not be displayed if set to true.
      projects: [], // These projects will not be displayed. example: ['my-project1', 'my-project2']
    },
  },
  social: {
    linkedin: 'omar-shehata-01b3a6206',
    phone: ['+1 514-572-2226 (Canada)', '+974 6648 5703 (Qatar)'],
    email: 'i.omarshehata@gmail.com',
  },
  resume: {
    fileUrl: '/Omar_Shehata_Resume.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'Go',
    'Ginkgo / Gomega',
    'TypeScript',
    'JavaScript',
    'Python',
    'Java',
    'C',
    'C++',
    'Clojure',
    'PHP',
    'SQL',
    'NestJS',
    'Next.js',
    'React.js',
    'Redux',
    'Node.js',
    'Express.js',
    'Spring Boot',
    'Passport.js',
    'Embedded JavaScript (EJS)',
    'HTML',
    'CSS',
    'Prisma',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'Kafka',
    'NATS',
    'Docker',
    'Docker Compose',
    'GitHub Actions',
    'Jest',
    'Playwright',
    'Postman',
    'TestRail',
    'SCIM 2.0',
    'Okta',
    'Microsoft Entra ID',
    'Jira',
    'Linear',
    'Confluence',
    'Snowflake',
    'Salesforce',
    'Collibra',
    'Monte Carlo',
    'Claude Code',
    'Claude Code MCP Servers',
    'Claude Code Skills & Subagents',
    'Claude Code Hooks',
    'OpenAI Codex CLI',
    'Git',
    'Linux',
    'Numpy',
    'Pandas',
    'Seaborn',
    'Matplotlib',
    'Sklearn',
    'Tensorflow',
  ],
  experiences: [
    {
      company: 'SwiftConnect',
      position: 'QA / Test Automation Engineer',
      from: 'June 2025',
      to: 'Present',
      companyLink: 'https://www.swiftconnect.io',
      description: [
        'Built the SCIM 2.0 QA program from the first commit: 35 Go test suites (318 of 325 tests) covering Users and Groups CRUD, PATCH, filtering, pagination, SQL injection and ETag versioning; 26 suites now gate every merge in CI.',
        'Sole author of a live identity-provider automation harness that drives real Okta, Entra ID (Microsoft Graph) and Grouper against the SCIM service, with scheduled GitHub Actions runs and per-test Slack reports.',
        'Built SCIM RFC 7643/7644 conformance and weekly drift-detection tooling, raising MUST-level conformance from 12/16 to 15/16.',
        'Designed and built a SCIM load and verification simulator solo for a stakeholder demo (Go, React, Docker Compose, Postgres, NATS) in 3.5 weeks.',
        'Wrote 206 of 512 Ginkgo specs in the Partner API functional suite (second-largest contributor, 15 of 19 endpoint areas), covering credentials, profiles, access levels, errors and webhook retry and durability.',
        'Initiated the system-tests suite from a spike and Confluence write-up on restarting and killing services from automation, adding graceful-shutdown and outage scenarios; it has since grown to 27 specs with the team.',
        'Led VMS end-to-end automation against a real S2 NetBox panel, building door and reader simulator helpers and getting the suite passing repeatedly in CI.',
        'Led deployment steps and environment upgrades for 34 releases, and owned release testing and sign-off for 11 Partner API releases, including C-CURE and S2 access-control validation.',
        'Filed 182 bugs in Jira/Linear and wrote a SCIM QA onboarding guide on Confluence used by 20 teammates.',
      ],
    },
    {
      company: 'SwiftConnect',
      position: 'QA Intern',
      from: 'May 2024',
      to: 'May 2025',
      companyLink: 'https://www.swiftconnect.io',
      description: [
        'Led release testing for the Visitor Management System and AccessCloud, running backend and end-to-end testing and sign-off across visitor management, wallet passes, access levels and bulk requests.',
        'Wrote Go (Ginkgo/Gomega) automation for the Client API and SCIM service, including bulk requests, invitations, role assignment, user and group sync, and SQL-injection checks.',
      ],
    },
    {
      company: 'Peintres PCE',
      position: 'Sales Representative',
      from: 'February 2024',
      to: 'June 2024',
      description: [
        'Generated qualified leads through direct outreach, consistently meeting or exceeding weekly targets.',
      ],
    },
    {
      company: 'BRP (Bombardier Recreational Products)',
      position: 'Data Governance Intern',
      from: 'January 2023',
      to: 'November 2023',
      companyLink: 'https://brp.com',
      description: [
        'Handled data privacy requests for the Data Privacy Office using Snowflake and Salesforce.',
        'Built SQL rule-based data quality monitors in Monte Carlo and email automations in Google Apps Script.',
        'Worked with the Data and Analytics team to deploy and integrate Collibra for data governance.',
      ],
    },
  ],
  education: [
    {
      institution: 'Concordia University',
      degree: 'Bachelor of Engineering, Software Engineering',
      from: '2020',
      to: '2025',
    },
  ],

  // To hide the `My Projects` section, keep it empty.
  externalProjects: [
    {
      title: 'Onyva: Outdoor Trip Planning Platform (Capstone)',
      description:
        'Capstone project with a team of 10 (Sep 2024 to Apr 2025): a platform for planning hikes, camping and running trips with group chats, route optimization, expense tracking, weather and to-do lists. Built NestJS REST APIs with Prisma and PostgreSQL for user profiles, trips, itineraries, shared to-do lists and routes, and wrote Jest unit tests with mocked dependencies for the trip, itinerary and user services. Stack: NestJS, Prisma, PostgreSQL, Next.js, Jest, Playwright, Turborepo.',
      imageUrl: '',
      link: 'https://onyva.vercel.app/',
    },
    {
      title: 'CondoHub: Condo Management Web and Mobile App',
      description:
        'Led backend development of NestJS REST APIs for property, unit and tenant management, secured with JWT and role-based privilege guards. Implemented facility reservations (availability, booking and updates) and Cloudinary image uploads, with Jest unit tests for authentication and units. Worked with the frontend team on the Next.js and Redux integration.',
      imageUrl: '',
      link: 'https://github.com/Condofy24/CondoManagement',
    },
    {
      title: 'Smart Home Simulator',
      description:
        'Team project built with a Spring Boot backend and a React frontend. Built the navbar and home page, user sign-up and backend sign-in, cookies and sign-out, time and temperature functionality, and a Command design pattern implementation for home controls.',
      imageUrl: '',
      link: 'https://github.com/OIS202/Smart-Home-Simulator',
    },
    {
      title: 'Garage Shop Scheduling Optimization Tool (Concordia VIII Hackathon)',
      description:
        'Built a Node.js backend that parses appointment data from CSV and schedules bookings first-in, first-out so a service bay is always available for each vehicle category, without overlaps. Added an HTML/CSS dashboard for real-time monitoring of the schedule, and tracking of actual and potential revenue.',
      imageUrl: '',
      link: 'https://github.com/OIS202/SAP-Challenge',
    },
    {
      title: 'YelpCamp',
      description:
        'Employing Express.js for the backend and crafting a frontend with Embedded JavaScript, HTML, and CSS. Utilized MongoDB and implemented Joi Schemas to establish robust form validation and data storage. Designed and implemented a robust authorization and authentication framework leveraging Passport.js to enhance system security and user authentication processes.',
      imageUrl: '',
      link: '',
    },
    {
      title: 'Warzone',
      description:
        'Leveraged pointers and employed STL containers, including vectors, to implement diverse game features such as maps, orders, and commands. Applied an MVC design pattern to systematically separate concerns and modularize autonomous code components. Utilized inheritance to promote code reusability and enhance specificity in design implementation.',
      imageUrl: '',
      link: 'https://github.com/Ahmad-Elmahallawy/Warzone-Game',
    },
  ],
  // Display blog posts from your medium or dev account. (Optional)
  blog: {
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: {
    id: '',
    snippetVersion: 6,
  },
  themeConfig: {
    defaultTheme: 'Coffee',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Hide the ring in Profile picture
    hideAvatarRing: false,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'procyon',
    ],

    // Custom theme
    customTheme: {
      primary: '#fc055b',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },

  // Optional Footer. Supports plain text or HTML.
};

export default config;
