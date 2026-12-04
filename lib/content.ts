/**
 * Page content, kept separate from layout so copy can be edited
 * without touching components. Every fact here comes from the
 * existing product listing — do not add unconfirmed claims.
 */

export const facts = {
  pages: 486,
  techniques: 50,
  bonuses: 6,
  steps: 7,
  chapters: 20,
  parts: 9,
};

export const framework = [
  { name: "Understand", short: "Understand", desc: "Build clarity before you try to memorise anything." },
  { name: "Chunk", short: "Chunk", desc: "Break complex information into manageable units." },
  { name: "Connect", short: "Connect", desc: "Link new ideas to what you already know." },
  { name: "Visualize", short: "Visualize", desc: "Use images, places, stories and mental cues." },
  { name: "Retrieve", short: "Retrieve", desc: "Practise recalling without looking at the book." },
  { name: "Space Your Revision", short: "Space", desc: "Revisit information at planned intervals." },
  { name: "Test Under Pressure", short: "Test", desc: "Practise retrieval under exam-like conditions." },
] as const;

export type ModuleIcon =
  | "brain"
  | "zap"
  | "calendar"
  | "puzzle"
  | "map"
  | "sigma"
  | "book"
  | "timer";

export const modules: {
  icon: ModuleIcon;
  title: string;
  desc: string;
  items: string[];
}[] = [
  {
    icon: "brain",
    title: "Attention & Understanding",
    desc: "Build a strong foundation before you try to memorise.",
    items: ["20-Second Preview", "Feynman Technique", "Why Chain", "Chunking", "Question-First Learning"],
  },
  {
    icon: "zap",
    title: "Active Recall",
    desc: "Stop checking if it looks familiar — produce the answer without looking.",
    items: ["Blank-Page Method", "Brain Dump", "Teach-It-Back", "Cover–Recall–Check", "5-Minute Recall Drill"],
  },
  {
    icon: "calendar",
    title: "Spaced Repetition & Smart Revision",
    desc: "Revisit topics at planned intervals instead of cramming at the end.",
    items: ["1–3–7–15–30 Revision Cycle", "Spaced Repetition System", "30-Day Memory Planner"],
  },
  {
    icon: "puzzle",
    title: "Mnemonics & Memory Codes",
    desc: "Create stronger cues for information that is hard to remember directly.",
    items: ["Story Method", "Acrostics", "Funny/Strange Image", "Keyword Anchoring", "Category Grouping"],
  },
  {
    icon: "map",
    title: "Memory Palace & Visual Memory",
    desc: "Use places and mental images for sequences, lists and processes.",
    items: ["Bedroom Method", "Route Method", "Mental Movie Technique"],
  },
  {
    icon: "sigma",
    title: "Formulas, Numbers & Dates",
    desc: "Dedicated methods for formulas, figures and years that keep slipping away.",
    items: ["Formula Association", "Formula Derivation", "Number Chunking", "Date & Year Memory", "Recall + Application"],
  },
  {
    icon: "book",
    title: "Facts, Definitions & Long Answers",
    desc: "Compress, organise and retrieve — instead of memorising word-for-word.",
    items: ["Definitions & lists", "Classifications", "Constitutional articles", "Long answers", "Similar concepts"],
  },
  {
    icon: "timer",
    title: "Exam-Day Memory",
    desc: "What to do when your mind goes blank and time pressure matters.",
    items: ["10-Second Retrieval Reset", "Pre-Exam Memory Lock", "Exam-Recall Triggers"],
  },
];

/** "Choose the right tool for the problem" — from the guide's toolkit table. */
export const problemToolMap: { problem: string; tool: string; why: string }[] = [
  { problem: "I don’t understand it", tool: "Feynman Technique", why: "Explain the idea in simple words to find exactly where your understanding breaks." },
  { problem: "There’s too much information", tool: "Chunking", why: "Break a big topic into small, connected units your memory can hold." },
  { problem: "The facts feel disconnected", tool: "Association", why: "Link each new fact to something you already know so it has a hook." },
  { problem: "It’s a long list", tool: "Category Grouping", why: "Sort items into meaningful groups so you recall the group, then the items." },
  { problem: "I mix up the order", tool: "Sequence Method", why: "Turn steps and processes into an ordered chain you can walk through." },
  { problem: "The definition is tricky", tool: "Definition Compression", why: "Reduce a definition to its essential keywords, then rebuild it from them." },
  { problem: "It’s a long answer", tool: "Keyword Anchoring", why: "Anchor each part of the answer to a keyword that pulls the rest back." },
  { problem: "I can’t hold formulas", tool: "Formula Mastery", why: "Understand, write, recall, apply and re-test — instead of copying it out again." },
  { problem: "Dates won’t stick", tool: "Date & Year Memory", why: "Give a year structure and a cue so it isn’t an isolated number." },
  { problem: "Similar concepts confuse me", tool: "Compare & Contrast", why: "Put look-alike ideas side by side and learn the key differences." },
  { problem: "I forget after a few days", tool: "Spaced Repetition", why: "Revisit on Day 1, 3, 7, 15 and 30 so memories are refreshed before they fade." },
  { problem: "I go blank in the exam", tool: "Retrieval Reset", why: "A short, practised routine to steady yourself and find a way back in." },
];

export const subjectGroups = [
  {
    label: "Formulas & numerical concepts",
    subjects: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    label: "Facts, dates & sequences",
    subjects: ["History", "Geography", "Polity"],
  },
  {
    label: "Concepts & terminology",
    subjects: ["Biology", "Economics"],
  },
] as const;

export type BonusPreview = "cheatsheet" | "formula" | "datefact" | "questions" | "calendar" | "emergency";

export const bonuses: {
  n: number;
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  preview: BonusPreview;
  /** Optional real preview image in /public/images — leave null to use the CSS mockup. */
  image: string | null;
}[] = [
  {
    n: 1,
    title: "50 Memory Techniques Cheat Sheet",
    tagline: "All 50 techniques at a glance",
    desc: "Quickly choose an approach for the exact problem you’re facing — without flipping back through the whole book.",
    points: ["Understanding · recall · formulas · dates & facts · sequences · long answers · exam day"],
    preview: "cheatsheet",
    image: "/images/bonus-1-cheat-sheet.webp",
  },
  {
    n: 2,
    title: "Formula Memory Sheet",
    tagline: "Turn formula memorisation into a system",
    desc: "Work through formulas step by step: what it calculates, variables, units, when to use it, derivation and closed-book recall.",
    points: ["Explain → Write → Derive → Apply → Recall later", "Best for Maths, Physics & Chemistry"],
    preview: "formula",
    image: "/images/bonus-2-formula-sheet.webp",
  },
  {
    n: 3,
    title: "Date & Fact Memory Sheet",
    tagline: "Stop memorising facts in isolation",
    desc: "Turn each fact into a memory structure and a retrieval cue — with reverse recall and a check for look-alike facts.",
    points: ["Fact → Memory structure → Retrieval cue", "History, Polity, Geography & more"],
    preview: "datefact",
    image: "/images/bonus-3-date-fact-sheet.webp",
  },
  {
    n: 4,
    title: "Active Recall Question Generator",
    tagline: "Turn any chapter into a practice test",
    desc: "Generate questions on definitions, comparisons, cause & effect, sequences and formulas — then track your recall score.",
    points: ["“What should I be able to answer without looking?”"],
    preview: "questions",
    image: "/images/bonus-4-active-recall.webp",
  },
  {
    n: 5,
    title: "30-Day Spaced Repetition Calendar",
    tagline: "Don’t study it once and forget it later",
    desc: "Schedule recall sessions across Day 1, 3, 7, 15 and 30, and note what you forgot, confused or need to fix.",
    points: ["Adjust intervals based on recall performance"],
    preview: "calendar",
    image: "/images/bonus-5-30-day-calendar.webp",
  },
  {
    n: 6,
    title: "“I Forgot Everything!” Emergency Revision Plan",
    tagline: "Exam close. Time short. Now what?",
    desc: "A structured plan for 7 days, 3 days, 1 day, 3 hours and 10 minutes before an exam — so you don’t restart from page 1.",
    points: ["Prioritize → Retrieve → Check → Fix → Retrieve again"],
    preview: "emergency",
    image: "/images/bonus-6-emergency-plan.webp",
  },
];

export const guideIncludes = [
  "Active Recall Workbook",
  "Memory Technique Tracker",
  "Spaced Repetition System",
  "30-Day Memory Planner",
  "Formula Mastery System",
  "Date & Fact Memory System",
  "7-Step “Remember Anything” Formula",
  "Subject-Wise Memory Strategies",
  "30-Day Memory Challenge",
];

export type AudienceIcon = "school" | "book" | "atom" | "stethoscope" | "landmark" | "users";

export const audiences: { icon: AudienceIcon; title: string; desc: string }[] = [
  { icon: "school", title: "CBSE Students", desc: "Build better recall for school exams and revision." },
  { icon: "book", title: "ICSE Students", desc: "Organise facts, concepts, definitions and long answers." },
  { icon: "atom", title: "JEE Aspirants", desc: "Practise recalling formulas, concepts and problem-solving information." },
  { icon: "stethoscope", title: "NEET Aspirants", desc: "Work with large volumes of Biology, Chemistry and Physics information." },
  { icon: "landmark", title: "UPSC Aspirants", desc: "Handle dates, facts, concepts and classifications at scale." },
  { icon: "users", title: "Any Student", desc: "Who wants a more systematic way to learn and remember." },
];

export const mindsetShifts = [
  { stop: "How many times have I read this chapter?", ask: "How much can I recall without looking?" },
  { stop: "Does this formula look familiar?", ask: "Can I write it from memory and use it correctly?" },
  { stop: "Did I understand the teacher?", ask: "Can I explain the concept myself?" },
];

export const oldLoop = ["Read", "Highlight", "Read again", "Forget", "Panic", "Cram"];
