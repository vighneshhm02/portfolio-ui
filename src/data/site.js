export const profile = {
  name: "Vighnesh H M",
  role: "SDET Intern at ZopSmart",
  focus: "AI engineering, Backend and DevOps",
  location: "Bengaluru, India",
  email: "vighneshhm@gmail.com",
  github: "https://github.com/vighneshhm02",
  linkedin: "https://www.linkedin.com/in/vighnesh-h-m",
  intro:
    "I'm a software engineer in Bengaluru working as an SDET Intern at ZopSmart. I build test automation across API, Android, and iOS, focused on catching failures early and keeping suites reliable.",
  focusDetail:
    "API design, databases, local models, and the systems that ship and run them.",
};

export const navItems = [
  { label: "Blog", to: "/blog" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact me", to: "/contact" },
];

export const homeFacts = [
  { label: "Based in", value: profile.location },
  { label: "Current role", value: profile.role },
  { label: "Education", value: "MCA, R V College of Engineering" },
];

export const skillGroups = [
  {
    label: "Languages",
    items: "Java, Python, JavaScript, SQL, HTML/CSS",
  },
  {
    label: "Backend & Web",
    items: "REST API Development, FastAPI, Node.js, React",
  },
  {
    label: "Databases",
    items: "MySQL, MongoDB, SQLAlchemy",
  },
  {
    label: "Testing & QA",
    items: "TestNG, RestAssured, Espresso, XCUITest, JSON Schema Validation, QMetry",
  },
  {
    label: "Tools",
    items: "Git, Docker, GitHub Actions, Linux, VS Code, IntelliJ",
  },
  {
    label: "Concepts",
    items: "OOP, MVC, SDLC, Agile",
  },
];

export const projects = [
  {
    id: "jarvis",
    title: "J.A.R.V.I.S.",
    tagline: "A fully local, privacy-preserving voice assistant for Linux.",
    description:
      "Built around a layered backend (API → services → database) with one-directional data flow between layers. A FastAPI service exposes voice, chat, speech, and conversation endpoints, while an Ollama-powered agent loop can call 11 OS-level actions.",
    highlights: [
      "Speech-to-text with Whisper and dual text-to-speech backends: Piper neural voice plus an espeak-ng fallback.",
      "Wake-word detection, session-state management, and a desktop tray launcher driven by global hotkeys.",
      "134-test automated suite covering actions, schema validation, endpoints, TTS, and hotkey parsing, with no live LLM calls.",
      "Ruff linting enforced in the workflow, keeping boundaries explicit across layers.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "Ollama", "Whisper", "Piper TTS"],
  },
  {
    id: "ollama",
    title: "Ollama Chat Interface",
    tagline: "A responsive chat interface for talking to local language models.",
    description:
      "Connects a React and Tailwind client to a Node.js backend that handles request processing and the client-server data flow to a local Ollama API. State management keeps the interface responsive, while iterative testing and Git-based version control kept each change deliberate.",
    highlights: [
      "Responsive chat interface integrating a local LLM API end to end.",
      "Node.js backend services handling request processing and client-server data flow.",
      "Client-side state management with iterative testing and clean Git-based version control.",
    ],
    stack: ["React", "Node.js", "REST API", "Tailwind CSS"],
  },
];

export const experience = [
  {
    org: "ZopSmart",
    role: "SDET Intern",
    period: "Jan 2026 – Sept 2026",
    location: "Bengaluru, India",
    streams: [
      {
        label: "Kroger Technology — Android & iOS Automation",
        points: [
          "Raised Android UI automation coverage from 33% to 82% in one quarter by designing and shipping a Compose test suite on a testTag-driven robot pattern; root-caused flaky failures in the semantics tree to keep the suite stable.",
          "Onboarded to XCUITest/Swift and automated iOS test cases covering the Search flow, alongside manual regression of release tickets in QMetry with defects logged.",
        ],
      },
      {
        label: "EazyUpdates — UI & API Automation",
        points: [
          "Analyzed and fixed 20 failing UI test cases and wrote 80 new test cases covering leaves, employee management, and holidays.",
          "Built a Gradle/TestNG/RestAssured API suite of 1,140 test cases; replaced hardcoded IDs with @BeforeClass fixtures, repaired a broken dependsOnMethods chain in the smoke suite, and handled conditional JSON schema validation for org-level config differences.",
        ],
      },
    ],
  },
  {
    org: "R V College of Engineering",
    role: "Student Placement Coordinator",
    period: "Mar 2025 – Jan 2026",
    location: "Bengaluru, India",
    streams: [
      {
        label: "Position of Responsibility",
        points: [
          "Coordinated placement drives, workshops, and industry connections supporting career development for MCA students.",
        ],
      },
    ],
  },
];

export const education = [
  {
    school: "R V College of Engineering",
    degree: "Master of Computer Applications (MCA)",
    meta: "Bengaluru, India · 2024 – 2026",
  },
  {
    school: "Sri Kolli Nageshwara Rao Gangayya FG Govt College",
    degree: "Bachelor of Science",
    meta: "Karnataka, India · 2019 – 2022",
  },
];

export const achievements = [
  {
    year: "2025",
    text: "Prototype selected among the Top 10 in the Societe Generale Hackathon (August 2025).",
  },
  {
    year: "2024",
    text: "PGCET Rank 54.",
  },
];

export const contactLinks = [
  {
    label: "LinkedIn",
    value: "/in/vighnesh-h-m",
    href: profile.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "@vighneshhm02",
    href: profile.github,
    external: true,
  },
  {
    label: "Location",
    value: profile.location,
  },
];
