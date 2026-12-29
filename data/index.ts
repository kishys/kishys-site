export type PositionItem = string | { title: string; date?: string }; // Use "---" or "" to insert a blank-line spacer between positions
export type AwardItem = { title: string; date: string };

export type ProjectDataProps = {
  title: string;
  description: string;
  summary: string;
  date: string;
  href?: string;
  tags: string[];
  startDate?: string; // ISO date string e.g. 2024-10-01
  endDate?: string; // ISO date string or 'Present'
  website?: string;
  repo?: string;
  vcard?: string;
  positions?: PositionItem[];
  awards?: AwardItem[];
  status?: "live" | "building"; // projects only
  shortLabel?: string; // 3-4 word label shown before the title on the home page
  image?: string; // project screenshot path
  highlights?: string[]; // project feature bullets
};

// Experiences data - displayed in the first carousel
export const experienceData: ProjectDataProps[] = [
  {
    title: "FRC Team 1241: THEORY6 - Robotics Team",
    description:
      "Joining this team to deepen my understanding of robotics, collaborate on innovative projects, and gain real-world experience in engineering and creative problem-solving, with a focus on working in the mechanical subteam and contributing to the design, construction, and testing of key robot subsystems.",
    summary: "Mechanical Subteam at FIRST Robotics Competition Team 1241: THEORY6",
    date: "Sep 2026 - Present",
    href: "team1241",
    startDate: "2026-09-01",
    endDate: "Present",
    website: "https://theory6.ca/",
    vcard: "https://team1241.kishansuhi.ca/",
    positions: [
      { title: "Manufacturing Team", date: "Sep 2026 - Present" },
      { title: "App Development Team", date: "Oct 2026 - Present" },
    ],
    awards: [
      { title: "Finalist - STEMley Cup Championship - Off-Season Event", date: "Oct 2026" },
      { title: "Finalist - Robots @ Mary Ward - Off-Season Event", date: "Sep 2026" },


    ],
    tags: [],
  },
  {
    title: "Innovire Logistics Team & Web Developer",
    description:
      "Over 200 youth were impacted through interactive STEM presentations and hands-on workshops designed to foster interest in science and aviation. Weekly collaboration meetings supported effective teamwork and clear communication. An aviation-based educational workshop was developed, and community events were organized in partnership with multiple organizations to enhance outreach and engagement.",

    summary:
      "STEM based Non-Profit Presentation, Workshops, and Website Development",
    date: "Oct 2024 - Present",
    href: "innovire",
    startDate: "2024-10-01",
    endDate: "Present",
    website: "https://innovire.ca",
    vcard: "https://innovire.kishansuhi.ca/",
    positions: [
      { title: "Full Stack Web Developer", date: "Sep 2025 - Present" },
      { title: "Logistics Team", date: "Oct 2024 - Present" },
    ],
    tags: [],
  },
  {
    title: "Deputy Executive Director - Dr. Interested",
    description:
      "Leading three key departments including Technology, Finance, and Events, with a focus on organizational leadership, strategic communication, and cross functional collaboration. Committed to fostering innovation, empowering teams, aligning efforts with the organization’s mission, and planning and executing major events to drive engagement, growth, and overall impact for Dr. Interested.",
    summary:
      "Deputy Executive Director / Vice President - Overseeing Technology, Finance, and Events",
    date: "Dec 2024 - Present",
    href: "drinterested",
    startDate: "2024-12-01",
    endDate: "Present",
    website: "https://www.drinterested.org",
    vcard: "https://drinterested.kishansuhi.ca/",
    positions: [
      { title: "Deputy Executive Director - Vice President", date: "Apr 2025 - Present" },
      { title: "Director of Technology", date: "Dec 2024 - Apr 2025" },
    ],
    awards: [
      { title: "Civic Award - City of Mississauga", date: "Jun 2026" },
      { title: "Ontario Volunteer Service Award", date: "May 2026" },
    ],
    tags: [],
  },
  {
    title: "RCAirCS Warrant OFficer",
    description:
      "Supports the instruction and supervision of cadets aged 12–16 by assisting officers and instructors in delivering lessons in areas such as aviation, survival skills, and required Performance Objectives (POs). Plays a key role in organizing flight drills, mentoring junior cadets, maintaining uniform standards and deportment, and promoting confidence and professionalism. Acts as a communication link between section leaders and officers to ensure effective training and leadership development.",
    summary:
      "Warrant Officer 2nd Class | 'A' SDWO | ALP NCO | Admin & Ops NCO Team ",
    date: "Nov 2021 - Present",
    href: "800squadron",
    startDate: "2021-11-01",
    endDate: "Present",
    website: "https://www.800squadron.com/",
    vcard: "http://800sqn.kishansuhi.ca/",
    positions: [
      { title: "'A' Squadron Deputy Warrant Officer", date: "Oct 2026 - Present" },
      { title: "Advanced Leadership Program NCO", date: "Oct 2026 - Present" },
      { title: "Admin & Operations Team", date: "Nov 2024 - Present" },
      { title: "General Instructor", date: "Sep 2024 - Present" },
    ],
    awards: [
      { title: "Top Flight Award", date: "Jun 2026" },
      { title: "5-Year Long Service Medal - Bar", date: "Jun 2026" },
      { title: "4-Year Long Service Medal", date: "Jun 2025" },
      { title: "Chartwell Heritage Glen Community Award", date: "Jun 2025" },
      { title: "Spirit Award - Level 2", date: "Jun 2023" },
    ],
    tags: [],
  },
  {
    title: "Co-Founder - Operations and Logistics",
    description:
      "Operations & Logistics Lead for the Explore3 Case Competition, overseeing event coordination, logistics planning, and execution to ensure seamless operations.",
    summary: "Explore3 Case Competition - Medicine, Law, and Finance",
    date: "May 2025 - Present",
    href: "explore3",
    startDate: "2025-05-01",
    endDate: "Present",
    website: "https://explore3.live/",
    vcard: "https://explore3.kishansuhi.ca/",
    positions: [
      { title: "Building Growth", date: "Dec 2025 - Present" },
      { title: "Operations and Logistics", date: "May 2025 - Present" }
    ],
    tags: [],
  },
  {
    title: "Lifeguard & Aquatics Instructor",
    description:
      "Ensures that community pools remain safe, supportive, and enjoyable for swimmers of all ages. Provides swim instruction to all ages, maintains oversight of aquatic safety, and supports community fitness and learning through structured aquatic programs.",
    summary: "City of Mississauga - Recreation & Culture Division",
    date: "Sep 2025 - Present",
    href: "aquatics",
    startDate: "2025-09-01",
    endDate: "Present",
    website: "https://www.mississauga.ca/",
    vcard: "https://www.mississauga.ca/",
    positions: [
      { title: "Lifeguard & Aquatics Instructor", date: "Sep 2025 - Present" },
      { title: "Junior Instructor - Volunteer", date: "Sep 2023 - May 2025" },
    ],
    awards: [
      { title: "Certificate of Appreciation - Contributions to Aquatics", date: "Apr 2024" },
    ],
    tags: [],
  },
];

export const projectData: ProjectDataProps[] = [
  {
    title: "Pomo",
    shortLabel: "Full-screen Pomodoro timer",
    summary: "A full-screen Pomodoro timer that runs entirely in the browser",
    description:
      "Pomo shows a live clock when it's idle and becomes a countdown once you start a session. There's no backend: sessions, settings, and progress are all saved in the browser with localStorage.",
    highlights: [
      "Seven colour themes",
      "Ambient sound generated in the browser",
      "A 0–100 momentum score",
      "Session log with a 7-day chart and CSV export",
    ],
    date: "Aug 2026",
    href: "pomo",
    startDate: "2026-08-07",
    status: "live",
    image: "/images/projects/pomo.png",
    website: "https://pomoexcel.vercel.app",
    repo: "https://github.com/kishys/pomoexcel",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"],
  },
  {
    title: "EduGenie",
    shortLabel: "AI homework tutor",
    summary: "An AI tutor that turns homework problems into step-by-step walkthroughs",
    description:
      "EduGenie takes a homework problem, typed or uploaded as an image, and breaks it down into a walkthrough you can follow one step at a time.",
    highlights: [
      "Reads problems from uploaded images with OCR",
      "Step-by-step walkthroughs with properly rendered math",
      "A chat for follow-up questions",
    ],
    date: "Mar 2026 - Present",
    href: "edugenie",
    startDate: "2026-03-16",
    endDate: "Present",
    status: "building",
    repo: "https://github.com/kishys/edugenie",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini API", "Tesseract.js", "Supabase", "KaTeX"],
  },
];

export type PostDataProps = {
  title: string;
  description: string;
  date: string;
  platform: 'substack' | 'medium' | 'linkedin';
  url: string;
  excerpt: string;
  featured?: boolean;
};

export type PlatformDataProps = {
  name: string;
  platform: 'substack' | 'medium' | 'linkedin';
  title: string;
  description: string;
  url: string;
  logo: string;
  color: string;
};

// Sample posts data - replace with your actual posts
export const postsData: PostDataProps[] = [
  {
    title: "My Latest Blog Post",
    description: "A comprehensive look at my recent thoughts and insights...",
    date: "2025-02-01",
    platform: "substack",
    url: "#",
    excerpt: "This is where I share my latest thoughts on technology, career development, and personal growth. Join me as I explore the intersection of engineering and innovation.",
    featured: true,
  },
];

// Certifications data
export type CertificationDataProps = {
  title: string;
  organization: string; // who issues the certification
  provider?: string; // where it was taken
  dateObtained: string; // e.g. "Dec 18, 2026"
  validUntil?: string;
  recertified?: boolean;
  orgLogo?: string; // path to org logo image
  certificateImage?: string; // path to certificate image, opens in a popup
};

export const certificationsData: CertificationDataProps[] = [
  {
    title: "Lifesaving Instructor",
    organization: "Lifesaving Society",
    provider: "Lifeguarding Academy",
    dateObtained: "Dec 18, 2026",
    validUntil: "Dec 17, 2028",
    recertified: true,
  },
  {
    title: "Swim Instructor",
    organization: "Lifesaving Society",
    provider: "Lifeguarding Academy",
    dateObtained: "Dec 18, 2026",
    validUntil: "Dec 17, 2028",
    recertified: true,
  },
  {
    title: "Intermediate First Aid and CPR C/AED",
    organization: "Canadian Red Cross",
    provider: "Toronto First Aid",
    dateObtained: "Nov 29, 2026",
    validUntil: "Nov 29, 2029",
  },
  {
    title: "National Lifeguard - Pool",
    organization: "Lifesaving Society",
    provider: "City of Mississauga",
    dateObtained: "Nov 14, 2026",
    validUntil: "Nov 13, 2028",
    recertified: true,
  },
];

// Platform information for your blog platforms
export const platformsData: PlatformDataProps[] = [
  {
    name: "Substack",
    platform: "substack",
    title: "Tech & Career Insights",
    description: "Deep dives into technology trends and career development in engineering.",
    url: "https://substack.com/@kishansuhi",
    logo: "/images/write/substack-logo.png",
    color: "#FF6B35",
  },
  {
    name: "Medium",
    platform: "medium",
    title: "Engineering Stories",
    description: "Technical articles and project breakdowns from my engineering journey.",
    url: "https://medium.com/@kishansuhi",
    logo: "/images/write/medium-logo.png",
    color: "#00AB6C",
  },
  {
    name: "LinkedIn",
    platform: "linkedin",
    title: "Professional Updates",
    description: "Career milestones, industry insights, and professional networking content.",
    url: "https://www.linkedin.com/in/kishansuhirthan/recent-activity/all/",
    logo: "/images/write/linkedin-logo.png",
    color: "#0077B5",
  },
];
