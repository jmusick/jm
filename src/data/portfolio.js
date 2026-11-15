// Portfolio content and the values derived from it. App.jsx renders these;
// edit content here.

export const githubUrl = 'https://github.com/jmusick'
export const linkedInUrl = 'https://linkedin.com/in/jdmusick'

export const skills = [
  'Astro',
  'Java',
  'JavaScript',
  'Lua',
  'Python',
  'TypeScript',
  'Vite',
  'HTML',
  'CSS',
  'MS SQL',
  'MySQL',
  'PostgreSQL',
  'PHP',
  'Spring',
  'Struts',
  'Bootstrap',
  'jQuery',
  'AEM',
  'AWS',
  'Azure',
  'Joomla',
  'Kentico',
  'WordPress',
  'Cloud migration',
  'Accessibility',
  'HIPAA',
  'KPI reporting',
  'SEO & analytics',
  'Team leadership',
]

export const projectGroups = [
  {
    title: 'UnitedHealthcare',
    projects: [
      {
        name: 'WebExchange Client Portal',
        description:
          'Modernized and improved a secure healthcare portal used by thousands of people to manage claims, track deductibles, request documents, and handle disputes.',
        stack:
          'Java, Struts, Spring, JavaScript, CSS, Bootstrap, jQuery, Jinja, REST',
      },
      {
        name: 'IWS Internal Workflow System',
        description:
          'Modernized the backend and interface of an internal platform used by dozens of departments. The system handles document indexing, OCR, configurable workflows, and role-based security.',
        stack:
          'Java, Struts, Spring, JavaScript, CSS, Bootstrap, jQuery, Jinja, REST',
      },
      {
        name: 'UMR Portals',
        description:
          'Develop and support 20+ configurable portals on the Optum Adaptive Platform. They serve millions of users across UMR, NYC, GEHA, and other clients and lines of business.',
        stack: 'Java, Spring, JavaScript, CSS, Bootstrap, jQuery, JSP, REST',
      },
    ],
  },
  {
    title: 'Personal',
    projects: [
      {
        name: 'Firelands Current',
        description:
          'Built an independent local-news site for Sandusky and the Firelands. It includes article publishing, an events calendar, threaded community discussions, reader accounts, a media library, and advertising management.',
        stack:
          'Astro, TypeScript, Cloudflare Workers, D1, R2, Better Auth, Cloudflare Turnstile, Cloudflare Email Sending',
        liveLink: 'https://firelandscurrent.com/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/firelands-current',
        linkText: 'Site repo',
        image: '/projects/firelands-current',
      },
      {
        name: 'Tagstash',
        description:
          'Designed and built a multi-user bookmarking app with active users, from the database architecture and React interface to the browser extension, email verification, REST APIs, and Stripe subscriptions.',
        stack: 'React, Cloudflare Pages & Workers, D1, Stripe, Resend, REST',
        liveLink: 'https://tagsta.sh/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/Tagstash',
        linkText: 'Site repo',
        secondaryLink: 'https://github.com/jmusick/TagstashExtension',
        secondaryLinkText: 'Extension repo',
        image: '/projects/tagstash',
      },
      {
        name: 'The Hidden Lodge',
        description:
          'Built a full-stack guild operations platform using Blizzard authentication and APIs, with D1-backed administration and analytics, scheduled data refreshes, a Python desktop bridge, and a Lua WoW addon. The addon exchanges preparedness, attendance, Great Vault, upgrade, and loot-history data through authenticated REST endpoints.',
        stack:
          'Astro, TypeScript, Cloudflare Pages & Workers, D1, Blizzard OAuth & API, REST, Python, Lua, GitHub Actions',
        liveLink: 'https://hidden-lodge.com/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/HiddenLodgeWebsite',
        linkText: 'Site repo',
        image: '/projects/hiddenlodge',
      },
      {
        name: 'Simon Rook',
        description:
          'Author site for Simon Rook and The Stoic Mind for Overthinkers, with a typed book catalogue, book detail pages, and retailer links. The colors and typography come from the cover art.',
        stack: 'Astro, TypeScript, HTML, CSS, Cloudflare Pages',
        liveLink: 'https://simonrook.com/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/SimonRook',
        linkText: 'Site repo',
        image: '/projects/simonrook',
      },
      {
        name: 'Dorian Black',
        description:
          'Official site for synth-pop project Dorian Black and the album After Tonight, with an embedded Spotify player, the full tracklist, an artist bio, and streaming links.',
        stack: 'Astro, JavaScript, HTML, CSS, Spotify Embeds',
        liveLink: 'https://dorianblack.com/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/DorianBlack',
        linkText: 'Site repo',
        image: '/projects/dorianblack',
      },
      {
        name: 'JD Musick',
        description:
          'Official site for electric blues and soul musician JD Musick and the debut album The Road Still Knows. Includes a tracklist, streaming links, artist information, and a protected contact form.',
        stack:
          'Astro, TypeScript, HTML, CSS, Cloudflare Pages, Cloudflare Turnstile, Cloudflare Email Sending',
        liveLink: 'https://jdmusick.band/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/JDMusick',
        linkText: 'Site repo',
        image: '/projects/jdmusick',
      },
      {
        name: 'Pneumaris Band',
        description:
          'Official site for Pneumaris, an atmospheric music project, with releases, band information, and links to social profiles and listening platforms.',
        stack: 'Astro, JavaScript, HTML, CSS, Web3Forms',
        liveLink: 'https://pneumarisband.com/',
        liveLinkText: 'View website',
        link: 'https://github.com/jmusick/pneumaris',
        linkText: 'Site repo',
        image: '/projects/pneumaris',
      },
    ],
  },
]

// Each screenshot is a 16:10 top crop exported as <image>-<width>.webp at these widths.
export const screenshotWidths = [400, 800, 1400]
export const featuredProjectNames = new Set([
  'Firelands Current',
  'Tagstash',
  'The Hidden Lodge',
])
const personalProjects = projectGroups.find((group) => group.title === 'Personal').projects
export const displayProjectGroups = [
  {
    title: 'Personal applications',
    className: 'personal-projects',
    projects: personalProjects.filter((project) => featuredProjectNames.has(project.name)),
  },
  {
    ...projectGroups.find((group) => group.title === 'UnitedHealthcare'),
    className: 'enterprise-projects',
  },
  {
    title: 'More websites',
    className: 'supporting-projects',
    projects: personalProjects.filter((project) => !featuredProjectNames.has(project.name)),
  },
]

export const experience = [
  {
    title: 'Associate Software Engineer',
    company: 'Optum, Inc.',
    range: 'May 2024 - Present',
    bullets: [
      'Develop and maintain full-stack healthcare applications serving thousands of users with Java, Spring, Struts, JSP/Jinja, JavaScript, Bootstrap, jQuery, CSS, and REST services.',
      'Modernize WebExchange and IWS across backend and UI layers, including workflow configuration, document indexing, OCR processing, and configurable security rules used by dozens of departments.',
      'Develop and support 20+ configurable portals on the Optum Adaptive Platform. They serve millions of users across UMR, NYC, GEHA, and other clients and lines of business.',
      'Refactored and forked WebExchange to support a new Network Provider Services unit under HealthSmart with new business rules and compliance requirements.',
      'Implement role-based access controls and security validations for HIPAA-regulated systems and enterprise data-protection requirements.',
      'Review peer code and work with QA, business analysts, developers, and stakeholders to get software ready for production.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Centene Corporation',
    range: 'May 2019 - May 2024',
    bullets: [
      'Continued development and support of proprietary TPA platforms WebExchange and IWS following acquisition of HealthSmart.',
      'Took on more Java and backend development, adding features, fixing bugs, and making the code easier to maintain.',
      'Upgraded legacy interfaces to modern UI frameworks and improved front-end and back-end maintainability, usability, and reliability.',
      'Worked across teams to adapt the platforms to changing business and regulatory requirements.',
      'Contributed to enterprise healthcare administration systems supporting large client populations.',
    ],
  },
  {
    title: 'Application Developer / Web Developer',
    company: 'HealthSmart',
    range: 'July 2014 - May 2019',
    bullets: [
      'Transitioned into application development after acquisition of Commerce Benefits Group, supporting WebExchange and IWS platforms.',
      'Learned Java and used it to fix bugs, add features, and support the platforms.',
      'Used HTML, CSS, and JavaScript to make enterprise interfaces easier to use and more consistent.',
      'Worked across teams to build improvements that met business and client requirements.',
      'Partnered with marketing to launch a redesigned HealthSmart.com on an updated Kentico CMS platform.',
      'Launched and maintained additional commercial websites supporting multiple HealthSmart divisions and product lines.',
    ],
  },
  {
    title: 'Website Administrator / Web Developer',
    company: 'Commerce Benefits Group',
    range: 'October 2012 - July 2014',
    bullets: [
      'Led development and optimization of MDLabTests.com, helping sustain approximately 20% annual online-sales growth during my tenure.',
      'Modernized site design with a full visual overhaul using Joomla CMS, PHP, JavaScript, CSS, and custom templating.',
      'Launched and managed approximately a dozen commercial websites, portals, and internal systems supporting multiple business divisions.',
      'Owned SEO strategy, social media, analytics, and digital advertising initiatives to drive traffic and revenue growth.',
      'Ran email marketing campaigns and tracked how they performed at attracting and retaining customers.',
      'Prepared business intelligence reports to help the owners make strategic decisions.',
      'Supported integration points between public-facing sites and internal TPA systems (WebExchange and IWS).',
    ],
  },
  {
    title: 'IT Manager',
    company: 'RestorePro, Inc.',
    range: 'September 2009 - November 2011',
    bullets: [
      'Managed and centralized IT operations for a growing disaster restoration company, replacing outsourced vendor support.',
      'Maintained PC hardware, servers, and network infrastructure to ensure reliable internal operations.',
      'Oversaw a move to cloud services to improve access, support growth, and strengthen disaster recovery.',
      'Led the move to a new customer service and CRM platform, simplifying workflows and client management.',
      'Developed and maintained multiple commercial websites across company divisions.',
      'Managed social media and marketing initiatives including print materials, email campaigns, and analytics.',
      'Made operations more efficient and improved the company’s online presence by coordinating IT and marketing work.',
    ],
  },
  {
    title: 'IT Manager',
    company: 'Accurate Business Machines',
    range: 'March 2008 - September 2009',
    bullets: [
      'Launched and expanded a new IT services division for a traditional office equipment provider.',
      'Designed offerings for PC repair, network design, website development and hosting, email solutions, and custom web applications.',
      'Built the IT services client base from zero to dozens of customers, helping the company expand from equipment sales into IT services.',
      'Managed projects from start to finish, delivering quality work that clients were satisfied with.',
      'Used my ISP and business IT experience to plan services and guide technical decisions.',
    ],
  },
  {
    title: 'IT Manager',
    company: 'HMC, Ltd',
    range: 'October 2004 - September 2007',
    bullets: [
      'Managed and mentored three Internet Support Technicians, providing escalation support and technical guidance while working directly with the company president.',
      'Oversaw daily support operations so connectivity and service issues were resolved promptly.',
      'Partnered with ownership to develop and launch HMC Tech, expanding into managed IT services for local businesses.',
      'Supported transition from primarily dial-up internet services to broadband offerings.',
      'Helped expand services, improve infrastructure, and plan for long-term growth.',
    ],
  },
  {
    title: 'Internet Specialist / IT',
    company: 'RS Office Solutions',
    range: 'July 2002 - October 2004',
    bullets: [
      'Helped launch and grow the IT services division within a traditional office equipment business.',
      'Implemented business email, website hosting, and small-scale server solutions for local clients.',
      'Configured and maintained servers supporting client services and internal operations.',
      'Delivered on-site IT support for hardware, networking, and workstation troubleshooting.',
      'Installed and configured PCs, printers, scanners, and network equipment in business environments.',
      'Partnered with sales teams to identify client technology needs and deliver practical IT solutions.',
    ],
  },
  {
    title: 'Internet Support Technician',
    company: 'Advanced Computer Connections',
    range: 'December 1999 - July 2002',
    bullets: [
      'Provided phone-based support for dial-up and early wireless broadband users, troubleshooting connectivity, email, and internet configuration.',
      'Diagnosed and resolved TCP/IP, modem, browser, and client-side email issues for residential and small business customers.',
      'Managed ISP account administration including user provisioning, password resets, and service configuration.',
      'Set up and maintained website hosting accounts and domain-related services.',
      'Helped maintain ISP infrastructure and improve service reliability.',
      'Learned web development and built small websites for local clients.',
      'Provided clear, non-technical customer guidance that improved resolution speed and satisfaction.',
    ],
  },
]

// Project stacks name the exact services each site uses; the skills list
// rolls those up so near-identical entries don't sit next to each other.
const skillAliases = {
  'Cloudflare Pages': 'Cloudflare Pages & Workers',
  'Cloudflare Workers': 'Cloudflare Pages & Workers',
}
const globalSkillExclusions = new Set(['Spotify Embeds', 'Web3Forms'])

const projectSkills = projectGroups
  .flatMap((group) => group.projects)
  .flatMap((project) => project.stack.split(','))
  .map((item) => item.trim())
  .filter(Boolean)
  .map((item) => skillAliases[item] ?? item)
  .filter((item) => !globalSkillExclusions.has(item))

const allSkills = Array.from(new Set([...skills, ...projectSkills])).sort(
  (a, b) => a.localeCompare(b)
)

const frontEndSkills = new Set([
  'Astro',
  'Bootstrap',
  'CSS',
  'HTML',
  'JavaScript',
  'Jinja',
  'jQuery',
  'JSP',
  'React',
  'TypeScript',
  'Vite',
])

const backEndSkills = new Set([
  'Better Auth',
  'C#',
  'Cron',
  'CRUD',
  'D1',
  'Java',
  'Lua',
  'MS SQL',
  'MySQL',
  'PHP',
  'PostgreSQL',
  'Python',
  'REST',
  'Spring',
  'Struts',
])

const softwareSkills = new Set([
  'AEM',
  'AWS',
  'Azure',
  'Cloudflare Email Sending',
  'Cloudflare Pages & Workers',
  'Cloudflare Turnstile',
  'Joomla',
  'Kentico',
  'R2',
  'Resend',
  'Stripe',
  'Unity',
  'Web3Forms',
  'WordPress',
])

const businessSkills = new Set([
  'Accessibility',
  'Cloud migration',
  'HIPAA',
  'KPI reporting',
  'SEO & analytics',
  'Team leadership',
])

export const categorizedSkills = allSkills.reduce(
  (acc, skill) => {
    if (businessSkills.has(skill)) {
      acc.Business.push(skill)
    } else if (frontEndSkills.has(skill)) {
      acc['Front End'].push(skill)
    } else if (backEndSkills.has(skill)) {
      acc['Back End'].push(skill)
    } else if (softwareSkills.has(skill)) {
      acc['Platforms & Tools'].push(skill)
    } else {
      acc['Platforms & Tools'].push(skill)
    }

    return acc
  },
  { 'Front End': [], 'Back End': [], 'Platforms & Tools': [], Business: [] }
)
