/**
 * profile.ts: ALL of the website's content lives in this one file.
 *
 * To update your site, edit the values below and save. You never need to
 * touch the components in src/components/; they only read from here.
 *
 * PLACEHOLDERS: anything written like "<ADD LINK>" is a placeholder.
 * Links that are still placeholders are automatically hidden on the site
 * (see `isRealLink` at the bottom), so it's safe to leave them until you
 * have the real URL.
 */

// ---------------------------------------------------------------------------
// Types: these describe the "shape" of each piece of content.
// If you make a typo (e.g. a missing field), your editor will underline it.
// ---------------------------------------------------------------------------

export type ProjectStatus = 'In progress' | 'Completed';

export interface Project {
  /** Used in the URL: /projects/<slug>. Must match a file in src/content/projects/ */
  slug: string;
  title: string;
  /** One-line description shown on the card. */
  pitch: string;
  tech: string[];
  status: ProjectStatus;
  /** Optional: year shown next to the status, e.g. "2024". */
  year?: string;
  githubUrl: string;
  demoUrl: string;
  /** Mini cartoon on the card: 'quiz' | 'cloud-shield' | 'bus' | 'qr' */
  doodle: 'quiz' | 'cloud-shield' | 'bus' | 'qr';
}

export interface Job {
  role: string;
  company: string;
  /** Shown as-is, e.g. "Jul 2026 – Present". */
  period: string;
  points: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface LeadershipRole {
  role: string;
  organisation: string;
  period: string;
  description: string;
}

export interface Painting {
  /** Path to an image inside the /public folder. */
  src: string;
  /** Describe the painting for screen-reader users (accessibility). */
  alt: string;
  title: string;
}

export interface Poem {
  title: string;
  /** A few lines of the poem. Use \n for a line break. */
  excerpt: string;
}

// ---------------------------------------------------------------------------
// Site-wide settings (used for SEO, sitemap and social-share previews)
// ---------------------------------------------------------------------------

export const site = {
  /** Your live website address. Update after deploying (also in astro.config.mjs). */
  url: 'https://vanshika-portfolio-orpin.vercel.app',
  title: 'Vanshika Painuly · Software Engineer',
  description:
    'Vanshika Painuly: Software Engineer building backend systems, AI-agent tools (MCP servers, Claude-powered workflows) and automation.',
};

// ---------------------------------------------------------------------------
// About you
// ---------------------------------------------------------------------------

export const person = {
  name: 'Vanshika Painuly',
  title: 'Software Engineer: Backend · AI Agents & MCP · Automation',
  location: 'Dehradun, Uttarakhand, India (open to remote)',
  email: 'vanshikapainuly25@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vanshika-painuly-94a220235',
  github: 'https://github.com/vanshikapainuly',
  /** The file you put at public/resume.pdf */
  resumeUrl: '/resume.pdf',

  /** Hero (top of the page): kept short on purpose. */
  heroGreeting: "Hi, I'm Vanshika",
  heroTitle: 'Software Engineer',
  heroLocation: 'Dehradun, India · open to remote',

  /** Short line above your email in the Contact section. */
  contactNote: 'The best way to reach me is by email.',

  /** About section. Each string is one paragraph. */
  about: [
    'Software Engineer at ZSapiens (intern Sep 2025 – Jun 2026, full-time since Jul 2026). I build Model Context Protocol (MCP) tools in Python with FastMCP and agentic workflows in n8n powered by Claude, and I\'m the sole developer of a production referral & rewards platform (PHP, MySQL).',
    'B.Tech CSE (Cloud Computing), Shoolini University, 2022–2026, CGPA 9.02.',
    'Outside code I paint watercolours, write poetry and make 2D cartoons.',
  ],
};

// ---------------------------------------------------------------------------
// Experience (newest first; shown as a timeline)
// ---------------------------------------------------------------------------

export const experience: Job[] = [
  {
    role: 'Software Engineer',
    company: 'ZSapiens',
    period: 'Jul 2026 – Present',
    points: [
      'Building MCP tools in Python (FastMCP) that let AI agents securely query and act on business data',
      'Set up a replica database so AI tools have a safe, realistic data source for development and testing',
      'Designing agentic workflows in n8n using Claude with the MCP tools',
      'Sole developer of the referral & rewards platform; added multi-level payouts, conditional eligibility and payout caps',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'ZSapiens',
    period: 'Sep 2025 – Jun 2026',
    points: [
      'Built a full-stack referral & rewards platform (PHP, MySQL, HTML/CSS/JS) with wallets, reward rules, billing reports and dashboards',
      'Automated Moodle LMS course setup: from ~40 minutes to ~1 minute per course',
      'Automated the import of a 700-question bank and quiz creation',
    ],
  },
];

// ---------------------------------------------------------------------------
// Projects (shown as cards; each also gets its own page from Markdown)
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  {
    slug: 'ai-quiz-generator',
    title: 'AI Quiz Generator for Moodle',
    pitch:
      'Teachers upload lecture notes; AI drafts quiz questions with answers and source quotes; teachers review; one click adds them to Moodle.',
    tech: ['PHP', 'Moodle APIs', 'LLM API', 'MySQL', 'GitHub Actions'],
    status: 'In progress',
    githubUrl: '<ADD LINK>',
    demoUrl: '<ADD LINK>',
    doodle: 'quiz',
  },
  {
    slug: 'cloudguard',
    title: 'CloudGuard: AI-powered AWS Cost & Security Checker',
    pitch:
      'Scans an AWS account (read-only) for wasted money and security risks and explains each fix in plain English.',
    tech: ['Python', 'FastAPI', 'boto3', 'AWS Lambda', 'DynamoDB', 'Terraform', 'LLM API'],
    status: 'In progress',
    githubUrl: '<ADD LINK>',
    demoUrl: '<ADD LINK>',
    doodle: 'cloud-shield',
  },
  {
    slug: 'bus-ps',
    title: 'Bus PS: Campus Bus Reservation System',
    pitch:
      'Web app for booking bus tickets between the university and town, with schedules, seat availability, and bus, conductor and destination management.',
    tech: ['Python', 'MySQL', 'HTML/CSS/JS'],
    status: 'Completed',
    year: '2024',
    githubUrl: '<ADD LINK>',
    demoUrl: '<ADD LINK>',
    doodle: 'bus',
  },
  {
    slug: 'qr-file-share',
    title: 'QR File Share: Local Network File Server',
    pitch:
      'Runs a local HTTP server on a desktop and shows a QR code with its IP address, so any device on the same network can open the shared files.',
    tech: ['Python'],
    status: 'Completed',
    year: '2023',
    githubUrl: '<ADD LINK>',
    demoUrl: '<ADD LINK>',
    doodle: 'qr',
  },
];

// ---------------------------------------------------------------------------
// Skills (grouped chips)
// ---------------------------------------------------------------------------

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Python', 'PHP', 'JavaScript', 'SQL', 'C++'] },
  {
    group: 'AI & Automation',
    items: ['MCP', 'FastMCP', 'Claude', 'n8n', 'LLM tool use', 'prompt design'],
  },
  {
    group: 'Backend & Data',
    items: ['REST APIs', 'FastAPI', 'Flask', 'Moodle web services', 'MySQL'],
  },
  {
    group: 'Cloud & Tools',
    items: ['AWS (EC2, S3, IAM, VPC)', 'Git/GitHub', 'Postman', 'Linux'],
  },
];

// ---------------------------------------------------------------------------
// Certifications & leadership
// ---------------------------------------------------------------------------

export const certifications = {
  issuer: 'AWS Academy',
  items: ['Cloud Architecting', 'Cloud Security Foundations', 'Cloud Developing'],
};

export const leadership: LeadershipRole[] = [
  {
    role: 'Vice President',
    organisation: 'Institute Innovation Council (Ministry of Education), Shoolini University',
    period: '2024–2026',
    description: 'Led 10 coordinators and 80+ members',
  },
  {
    role: 'Treasurer',
    organisation: 'The Red Taboos Club',
    period: '2023–2024',
    description: 'Managed budget and a 60-member team',
  },
  {
    role: 'Team Leader',
    organisation: 'SPRINT',
    period: '2023',
    description: 'Led a 20-member team',
  },
];

// ---------------------------------------------------------------------------
// Beyond Code: replace these placeholders with your own work.
// Put image files in public/images/beyond-code/ and update `src` and `alt`.
// ---------------------------------------------------------------------------

/** Short line at the top of the Beyond Code section. */
export const beyondCodeIntro =
  'Outside code I paint watercolours, write poetry and make 2D cartoons.';

export const paintings: Painting[] = [
  {
    src: '/images/beyond-code/painting-1.svg',
    alt: 'Placeholder for a watercolour painting',
    title: '<ADD PAINTING TITLE>',
  },
  {
    src: '/images/beyond-code/painting-2.svg',
    alt: 'Placeholder for a watercolour painting',
    title: '<ADD PAINTING TITLE>',
  },
  {
    src: '/images/beyond-code/painting-3.svg',
    alt: 'Placeholder for a watercolour painting',
    title: '<ADD PAINTING TITLE>',
  },
];

export const poems: Poem[] = [
  { title: '<ADD POEM TITLE>', excerpt: '<ADD A FEW LINES OF YOUR POEM>' },
  { title: '<ADD POEM TITLE>', excerpt: '<ADD A FEW LINES OF YOUR POEM>' },
];

// ---------------------------------------------------------------------------
// Helpers: is this text still a "<ADD ...>" placeholder (or empty)?
// Components use these to hide things you haven't filled in yet.
// ---------------------------------------------------------------------------

export function isPlaceholder(text: string): boolean {
  return text.trim() === '' || text.includes('<ADD');
}

export function isRealLink(url: string): boolean {
  return !isPlaceholder(url);
}
