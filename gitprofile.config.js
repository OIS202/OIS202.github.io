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
    'k6 (learning)',
    'Grouper',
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
      companyLink: 'https://swiftconnect.com/',
      description: [
        {
          title: 'SwiftConnect at a glance (May 2024 to present)',
          items: [
            '118 merged pull requests across the automation, gravity-atlas and Nebula repositories.',
            '452 Jira tickets assigned and 363 work tickets created (182 bugs, 89 tasks, 66 sub-tasks, 8 spikes, 4 epics).',
            '318 of the 325 Go tests in the Gravity SCIM suites, and 206 of the 512 Partner API automation specs.',
            'Onboarding documentation read 89 times by 20 teammates in the last 12 months.',
          ],
        },
        {
          title: 'Gravity SCIM QA program (Jul to Nov 2026)',
          items: [
            'Wrote the first SCIM commit in the gravity-atlas repository and built out 35 SCIM suites covering Users and Groups across POST, GET, PUT, PATCH, DELETE and list, plus filtering, sorting, pagination, null fields, SQL injection and meta.lastModified.',
            'Authored 98% of the current SCIM suite code and 318 of 325 Go tests; built the shared scimroundtrip test kit (96%) and the SCIM-to-Carina end-to-end test kit (100%).',
            'Built SCIM-to-Carina end-to-end sync coverage for user sync and group sync, plus a SCIM-to-Core reconciler for data-integrity checks.',
            'Promoted 11 green SCIM suites into the merge gate; 26 of 35 SCIM suites are now gate-required, out of 72 gated suites overall.',
            'Proved the SCIM CI profile was stable: three complete 18-suite runs produced an identical failure set, the gate-required set passed 28 of 28 against main, and full 18-suite runs took 349 to 384 seconds.',
            'Added always-on validation of the sync messages SCIM publishes over NATS, property-based tests (PUT idempotency, single primary value, PATCH atomicity), versioning and ETag tests, and security and privacy checks (no personal data in logs, organization isolation, auth robustness, legacy tokens).',
            'Fixed security-scanner findings in my own tooling, including a path-traversal issue (CWE-22).',
          ],
        },
        {
          title: 'Live identity-provider automation',
          items: [
            'Sole author of the live-client harness and its CI workflow, which drives real Okta, Microsoft Entra ID (via Microsoft Graph) and Grouper against Gravity SCIM, with scheduled runs and per-test Slack reports.',
            '33 tests in the harness on main; Entra verified live and green in 14.7 seconds.',
            'Found identity-provider-specific behaviour that fed product requirements, such as how Grouper, Okta and Entra differ when refusing group deletes, and a root-cause analysis of Okta Group Push.',
            'Raised the Grouper CI timeout and made unfinished tests report as drift instead of passing silently.',
            'Covered 7 identity providers: 3 live (Okta, Entra ID, Grouper) and 4 emulated by request shape (Google, OneLogin, SailPoint, Ping).',
          ],
        },
        {
          title: 'SCIM standards conformance (RFC 7643 / 7644)',
          items: [
            'Built a SCIM RFC conformance harness with a requirement ledger and weekly report, taking MUST-level conformance from 12/16 to 15/16 and SHOULD-level from 1/3 to 2/3 in one pull request.',
            'Extracted 345 normative sentences from the RFCs, 245 of them server obligations, mapped to 109 clauses; a coverage audit puts 54 of 110 clauses fully covered.',
          ],
        },
        {
          title: 'SCIM drift and contract tracking',
          items: [
            'Sole author of the weekly scim-drift workflow and the drift classifier in the in-repo argus tool, plus contract-snapshot, wire-diff and soak harnesses.',
          ],
        },
        {
          title: 'SCIM load and verification simulator',
          items: [
            'Designed and built, solo, a load and verification bench for the Gravity SCIM service for a stakeholder demo, as a new way to test beyond Postman.',
            'Generates configurable concurrent SCIM traffic from reproducible seeds, then automatically verifies HTTP results, logs (no errors or personal data) and database and Core state.',
            'Go backend, React control panel with a live run view, and a Docker Compose stack (Postgres, NATS, mock and real Core): about 19,000 lines and 82 tests, built in about 3.5 weeks.',
          ],
        },
        {
          title: 'Partner API automation (Mar 2025 to Nov 2026)',
          items: [
            'Wrote 206 of the 512 specs in the Partner API functional suite (second-largest contributor), covering 15 of 19 endpoint folders; the whole suite reaches 43 of 44 operations (98%).',
            'My areas: profiles (68 specs), credentials (30), webhooks (22 of 58), errors (17), profile systems, access-level assignment, PACS and photos.',
            'Feature coverage includes mobile eligibility, credential ranges and max uses, access levels in API v3, bulk access-level assignment, 403/404/413 error handling, PIN numbers, redaction of sensitive fields in logs, and behaviour during a Core outage.',
            'Webhooks: expiry, delivery retry with crash durability, duplicate rejection, multiple webhooks per organization and payload fields; also wrote the webhook receiver the tests use.',
            'Initiated and wrote the full ACS-transactions suite (list by PACS, reader, profile and credential): 22 of 22 specs.',
          ],
        },
        {
          title: 'AccessCloud and Client API automation',
          items: [
            'QA on AccessCloud across visitor management, meeting notifications, wallet passes, multiple access levels per tenant, and bulk request resilience (stuck requests on startup, graceful shutdown), status visibility and duplicate prevention.',
            'Wrote 49 Client API specs across bulk requests (list, validate, cancel, completion emails), account invitations, role assignment and revocation, self role archetypes and the errors endpoint.',
          ],
        },
        {
          title: 'System tests',
          items: [
            'Initiated the system-tests suite: started with a spike and a Confluence write-up on restarting and killing services from automation, then delivered the working suite.',
            'Added graceful-shutdown (SIGINT) tests and later Partner API durability and outage scenarios; the suite has since grown to 27 specs with the wider team.',
          ],
        },
        {
          title: 'SCIM (EPI / Nebula) automation',
          items: [
            'Wrote 69 specs, about 22.5% of the current code: users and groups for add, edit, patch, browse and delete, Azure mode, SQL injection, case sensitivity, backward compatibility, forced-modify resync, custom fields and cost centers, request validation and replica migration.',
            'Did a large test-suite clean-up and refactor; on the clean-up branch, removed a net 48 time.Sleep calls, including replacing 10 repeated config-apply sleeps with a single helper.',
          ],
        },
        {
          title: 'VMS end-to-end automation against a real S2 NetBox panel (Oct to Nov 2026)',
          items: [
            'Top author by line share (72%) of the VMS end-to-end scenario code.',
            'Built S2 NetBox and door and reader simulator helpers, QR-credential setup and translation checks between S2 and the unified format, moved the suite to a new test building, and got it passing repeatedly both locally and in CI.',
            'Coordinated CI runner network and database access with the infrastructure team, and broke the work into right-sized QA tickets, including spikes on webhook log reading and webhook resilience.',
          ],
        },
        {
          title: 'Release testing and deployments',
          items: [
            'Led deployment steps for 34 releases, keeping the deployment-steps pages on Confluence up to date and reminding developers to label release-impacting tickets and add their deployment steps.',
            'Ran environment upgrades for the QA, Prelude and Snowball environments, with service-by-service commit pins.',
            'Owned release testing and sign-off for 11 Partner API releases, including running one release end to end and triaging Partner API functional-run failures.',
            'Signed off backend and end-to-end testing for Access Management releases on both S2 and C-CURE.',
            'Recruited a QA from another squad to help with release testing.',
          ],
        },
        {
          title: 'Access-control (PACS) validation: C-CURE and S2',
          items: [
            'C-CURE: set up and validated an EPI replica on QA with a C-CURE access-control system, confirming profiles synced to both the ACS and the partition tables; validated system and credential endpoints and webhooks for C-CURE-backed systems; included C-CURE in release end-to-end sign-offs.',
            'S2: found that S2 sending an empty activate time overwrote credential data; investigated Wavelynx-on-Lenel-S2 max-uses issues; validated S2 credential-deletion sync and found a missing pacs_id and an attribute gap in the system API; found a QR credential not deactivated in S2; built automated NetBox and door-simulator swipe checks.',
          ],
        },
        {
          title: 'Bug finding and board management',
          items: [
            '148 bugs currently assigned across ACCESS, DEX, INTNP and Gravity, and 182 bugs created.',
            'Examples: Okta PUT with empty members, Entra deactivation, 6 SCIM bugs filed against Nebula, and a batch code review of the SCIM service covering race conditions, swallowed errors and SQL-injection risks.',
            'Filed about 30 SCIM spec-compliance bugs in one pass, about 15 concurrency and security bugs, and planned 14 Partner API automation tickets in one session.',
            'Created epics for SCIM automation coverage and SCIM Gravity bugs; cleaned up the SCIM board, proposed a DEX board clean-up before release testing, and added a needs-discussion label and Linear views so discussion items surface in the SOS meeting.',
            'Compared dev and QA API latency with and without concurrency and posted a results table.',
          ],
        },
        {
          title: 'Knowledge sharing',
          items: [
            'Wrote an 8-page SCIM QA onboarding set on Confluence: What is SCIM?, Local Setup, Sourcing Out to Core (entity_field_map), Reader Tool, Definition of Done, Running the Functional Tests, Using Claude for Automation, and Getting Started.',
            'The onboarding set reached 89 views from 20 teammates in the last 12 months; the Reader Tool page alone reached 12 people.',
            'Wrote the onboarding tickets for SCIM, Partner API QA and the SCIM team QA onboarding doc; organised an Atlas walkthrough for all QAs and proposed a dedicated Gravity QA channel.',
            'Mentored a junior QA through payload debugging and merge readiness.',
          ],
        },
        {
          title: 'Other',
          items: [
            'Enabled test environments on the Nebula platform with 4 merged pull requests: turned on SCIM replica_migration and granted the Partner API service the permissions its new features needed; reviewed a peer\'s bootstrap pull request.',
            'Coordinated demos and retros for two squads.',
            'Started learning performance testing with k6 to apply to Gravity SCIM.',
            'Raised product-requirement questions on mobile eligibility and a JWKS proof of concept with the Gravity engineering group.',
          ],
        },
      ],
    },
    {
      company: 'SwiftConnect',
      position: 'QA Intern',
      from: 'May 2024',
      to: 'May 2025',
      companyLink: 'https://swiftconnect.com/',
      description: [
        {
          title: 'Visitor Management System (VMS)',
          items: [
            'Performed manual functional and regression testing of the Visitor Management System across backend and front end.',
            'Wrote and maintained VMS test cases in TestRail.',
          ],
        },
        {
          title: 'Release testing',
          items: [
            'Led release testing for VMS and AccessCloud, owning backend and end-to-end testing and release sign-off.',
            'Ran a release backend testing thread with a test-coverage spreadsheet, a screenshot folder and a dedicated test organization, and caught tickets added late to the release.',
          ],
        },
        {
          title: 'PACS validation',
          items: [
            'Validated access-control (PACS) integrations end to end as part of release testing, including investigating S2 credential issues.',
          ],
        },
        {
          title: 'Other',
          items: [
            'Recorded a step-by-step bug reproduction video for a developer.',
          ],
        },
      ],
    },
    {
      company: 'Peintres PCE',
      position: 'Sales Representative',
      from: 'February 2024',
      to: 'June 2024',
      description: [
        'Generated qualified leads through direct outreach, consistently meeting or exceeding weekly targets.',
        'Engaged potential clients by clearly communicating service value and securing appointments.',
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
        'Built email triggers in Google Apps Script to improve team efficiency.',
        'Worked with the Data and Analytics team to deploy and integrate Collibra for data governance.',
        'Built SQL rule-based data quality monitors in Monte Carlo.',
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
    },
    {
      title: 'Warzone',
      description:
        'Leveraged pointers and employed STL containers, including vectors, to implement diverse game features such as maps, orders, and commands. Applied an MVC design pattern to systematically separate concerns and modularize autonomous code components. Utilized inheritance to promote code reusability and enhance specificity in design implementation.',
      imageUrl: '',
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
