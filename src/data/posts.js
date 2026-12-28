export const posts = [
  {
    slug: "sdet-to-backend",
    title: "From SDET to AI engineering, Backend and DevOps",
    date: "September 12, 2026",
    datetime: "2026-09-12",
    readTime: "5 min read",
    excerpt:
      "Testing showed me how systems break. Here is how that experience shapes my move into AI engineering, Backend and DevOps.",
    blocks: [
      {
        type: "p",
        text: "For the last several months I’ve spent my working hours inside test suites: Gradle, TestNG, RestAssured, Compose, and XCUITest. My job was to check behavior repeatedly and make failures clear enough to diagnose quickly.",
      },
      {
        type: "p",
        text: "Along the way, the more interesting questions shifted from “did this pass?” to “why was this fragile in the first place?” That pushed me toward AI engineering, Backend and DevOps.",
      },
      {
        type: "h2",
        text: "What testing gave me",
      },
      {
        type: "p",
        text: "Writing 1,140 API tests teaches you to spot assumptions quickly. A suite encodes what you expect about contracts, data, ordering, and configuration. When a test breaks for a surprising reason, it usually exposes an implicit dependency.",
      },
      {
        type: "list",
        items: [
          "Contracts before code. Schema validation trained me to read an API as an explicit interface, not just a handler.",
          "Debuggability matters. If a failure takes an hour to trace, the system needs clearer structure.",
          "Fix one root cause at a time. That works for flaky test suites and for backend services.",
        ],
      },
      {
        type: "h2",
        text: "What I’m building now",
      },
      {
        type: "p",
        text: "I’m spending time on API design, databases, local models, and deployment. FastAPI has been my main practice ground because it keeps validation, business logic, and persistence easy to separate. J.A.R.V.I.S., my local voice assistant, came out of that work: a layered API → services → database layout, an Ollama agent loop, and a test suite that runs with no live model calls.",
      },
      {
        type: "p",
        text: "I’m bringing my testing habits into system design: define contracts early, isolate external dependencies, and think through failure modes before shipping.",
      },
    ],
  },
  {
    slug: "failure-design",
    title: "What 1,140 API tests taught me about failure design",
    date: "August 24, 2026",
    datetime: "2026-08-24",
    readTime: "6 min read",
    excerpt:
      "Notes from building and repairing a 1,140-test API suite with Gradle, TestNG, and RestAssured.",
    blocks: [
      {
        type: "p",
        text: "The EazyUpdates API suite started with failing checks and grew to 1,140 test cases built with Gradle, TestNG, and RestAssured. Most of the real lessons came from failures that looked like test bugs at first, but turned out to be setup or contract issues.",
      },
      {
        type: "h2",
        text: "Hardcoded IDs hide dependencies",
      },
      {
        type: "p",
        text: "Tests referencing fixed record IDs broke whenever seed data changed. Replacing those constants with @BeforeClass fixtures made setup explicit, kept the suite portable, and showed which tests actually shared context.",
      },
      {
        type: "h2",
        text: "Fix broken test dependencies",
      },
      {
        type: "p",
        text: "A broken dependsOnMethods chain in the smoke suite was hiding real failures behind cascade skips. Once repaired, each test reported its own outcome clearly instead of failing because an earlier step broke.",
      },
      {
        type: "h2",
        text: "Schemas drift by organization",
      },
      {
        type: "p",
        text: "Some organizations configure fields differently, so one rigid JSON schema caused false positives. Conditional schema validation let the suite enforce required fields while allowing documented org-level variation.",
      },
      {
        type: "h2",
        text: "What I’d do next time",
      },
      {
        type: "list",
        items: [
          "Start with a small set of contract tests before scaling case count.",
          "Name fixtures clearly so test reports show what setup ran.",
          "Root-cause flaky failures before adding retries or loosening assertions.",
          "Keep smoke tests independent so they remain reliable during outages.",
        ],
      },
      {
        type: "p",
        text: "A suite is only useful if engineers trust its failures when the codebase changes.",
      },
    ],
  },
  {
    slug: "jarvis",
    title: "Building J.A.R.V.I.S.: a voice assistant that never leaves my machine",
    date: "July 3, 2026",
    datetime: "2026-07-03",
    readTime: "4 min read",
    excerpt:
      "Whisper, FastAPI, Ollama, Piper, and a test suite that runs with no live LLM calls.",
    blocks: [
      {
        type: "p",
        text: "J.A.R.V.I.S. started with one constraint: everything stays local. Audio never leaves the machine, conversation history stays in a local database, and the test suite has no network dependency.",
      },
      {
        type: "h2",
        text: "A one-way architecture",
      },
      {
        type: "p",
        text: "The backend follows a straightforward API → services → database layout with one-directional data flow. FastAPI exposes endpoints for voice, chat, speech, and conversations. Pydantic validates inputs and outputs, SQLAlchemy manages persistence, and services stay decoupled from HTTP handling.",
      },
      {
        type: "h2",
        text: "Voice in, action out",
      },
      {
        type: "p",
        text: "On input, Whisper handles speech-to-text behind a wake-word detector. On output, Piper provides neural TTS with espeak-ng as a fallback when Piper is unavailable.",
      },
      {
        type: "p",
        text: "Behind the conversation endpoint sits an Ollama agent loop supporting 11 OS-level actions, including launching apps, searching files, running shell commands, and web search. Session state, global hotkeys, and a tray launcher tie it into the desktop.",
      },
      {
        type: "h2",
        text: "Testing without live models",
      },
      {
        type: "p",
        text: "The 134-test suite covers actions, schema validation, endpoints, TTS, and hotkey parsing using deterministic mocks instead of live LLM calls. Ruff runs in the workflow to keep formatting and linting consistent.",
      },
      {
        type: "list",
        items: [
          "Mock the model boundary, not the surrounding service logic.",
          "Expose OS actions through a single typed interface.",
          "Cover fallbacks like espeak-ng in tests.",
          "Keep tests deterministic so CI runs fast and offline.",
        ],
      },
      {
        type: "p",
        text: "Building local-first also makes every dependency explicit, bounded, and easier to test on its own.",
      },
    ],
  },
  {
    slug: "android-coverage",
    title: "Making Compose UI tests less flaky while going from 33% to 82%",
    date: "June 11, 2026",
    datetime: "2026-06-11",
    readTime: "4 min read",
    excerpt:
      "Notes from raising Android Compose UI automation coverage from 33% to 82% without sacrificing suite stability.",
    blocks: [
      {
        type: "p",
        text: "When Android UI automation coverage sat at 33%, writing tests quickly would have inflated the number without helping the team. Raising coverage to 82% over one quarter meant fixing stability issues as we expanded the suite.",
      },
      {
        type: "h2",
        text: "A robot pattern with stable handles",
      },
      {
        type: "p",
        text: "The Compose test suite uses a testTag-driven robot pattern. Screens expose a small set of actions and assertions, keeping tests decoupled from view internals. When a layout changes, the robot layer updates in one place instead of across every test.",
      },
      {
        type: "h2",
        text: "Root-causing semantics tree flakes",
      },
      {
        type: "p",
        text: "Repeated flaky failures came down to semantics tree issues where nodes merged or disappeared, making selectors ambiguous. Fixing those semantics in the app reduced test flakiness and improved accessibility at the same time.",
      },
      {
        type: "h2",
        text: "Crossing into iOS",
      },
      {
        type: "p",
        text: "I also onboarded to XCUITest and Swift to automate the iOS Search flow, alongside manual regression testing in QMetry and defect logging. Working across both Compose and XCUITest reinforced the same habit: give every interactive element a clear, stable identifier.",
      },
      {
        type: "list",
        items: [
          "Keep selectors inside a robot layer so tests focus on user behavior.",
          "Fix ambiguous semantics instead of hiding flakes behind retries or waits.",
          "Track coverage alongside flake rate.",
        ],
      },
    ],
  },
];
