export type EventCategory =
  | "Hackathon"
  | "Speaking"
  | "Strategy"
  | "Leadership"
  | "Workshop"
  | "Live Project";

export type EventStatus = "live" | "upcoming" | "closed";

export type EventItem = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  mode: "Online" | "On-ground" | "Hybrid";
  city?: string;
  startDate: string;
  endDate: string;
  prize?: string;
  teamSize: string;
  fee: string;
  registerUrl: string;
  featured?: boolean;
  tags: string[];
  result?: string;
};

export const categories: Array<"All" | EventCategory> = [
  "All",
  "Hackathon",
  "Speaking",
  "Strategy",
  "Leadership",
  "Live Project",
  "Workshop",
];

export const events: EventItem[] = [
  {
    id: "nexus-2026",
    title: "InteractUp Nexus National Hackathon",
    tagline: "Redesign the digital identity of a national-level youth organisation.",
    description:
      "A three-round, project-based national hackathon. Round 1: explore interactup.in, then redesign, develop and deploy your own version of the InteractUp website. Builders who advance get new project briefs in the next two rounds.",
    category: "Hackathon",
    status: "live",
    mode: "Online",
    startDate: "2026-11-25T09:00:00+05:30",
    endDate: "2026-12-31T23:59:00+05:30",
    prize: "3 rounds · 1 winning team",
    teamSize: "1–4 members",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh",
    featured: true,
    tags: ["UI/UX", "3D & animation", "Deploy on Vercel", "Open stack"],
  },
  {
    id: "signal-2027",
    title: "SIGNAL — National Speaking Battle",
    tagline: "A high-intensity critical thinking and public speaking championship.",
    description:
      "Speaking battles, debates, extempore, political simulations and strategic discussions. SIGNAL 2026 drew 800+ participants from across India; 10 reached the Grand Final.",
    category: "Speaking",
    status: "upcoming",
    mode: "Online",
    startDate: "2027-01-18T10:00:00+05:30",
    endDate: "2027-02-22T20:00:00+05:30",
    prize: "Grand Final crown",
    teamSize: "Solo",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Debate", "Extempore", "Grand Final"],
  },
  {
    id: "fluency-2027",
    title: "Fluency Batch — Weekend Sessions",
    tagline: "Certified weekly batches that end stage fear.",
    description:
      "Every weekend: fluency drills, impromptu rounds, JAM, storytelling and peer feedback circles. Open to students and professionals anywhere in the world.",
    category: "Workshop",
    status: "upcoming",
    mode: "Online",
    startDate: "2027-01-09T19:00:00+05:30",
    endDate: "2027-03-27T21:00:00+05:30",
    teamSize: "Open to all",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Weekends", "Certificate", "Fluency"],
  },
  {
    id: "mystery-audit-2027",
    title: "Live Project: Mystery Audit Cohort",
    tagline: "On-ground customer experience audits across Indian cities.",
    description:
      "Trained student observers visit stores and branches, score service quality and file compliance reports. Structured, paid-in-experience, CV-worthy fieldwork.",
    category: "Live Project",
    status: "upcoming",
    mode: "On-ground",
    city: "Pan-India",
    startDate: "2027-01-15T09:00:00+05:30",
    endDate: "2027-02-28T18:00:00+05:30",
    teamSize: "Cohort of 25",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Field audit", "Pan-India", "Certificate"],
  },
  {
    id: "strat-x-2027",
    title: "STRAT-X 2027 — From idea to national execution",
    tagline: "Design a strategy, then execute it on the ground.",
    description:
      "Four stages: research, national strategy design, jury presentation and a one-month execution sprint. Top 3 executing teams share a ₹1,00,000 prize pool.",
    category: "Strategy",
    status: "upcoming",
    mode: "Online",
    startDate: "2027-02-01T10:00:00+05:30",
    endDate: "2027-03-20T20:00:00+05:30",
    prize: "₹1,00,000 pool",
    teamSize: "1–4 members",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Consulting", "Execution sprint", "Jury"],
  },
  {
    id: "ranking-arena-2027",
    title: "The Ranking Arena",
    tagline: "One minute, one topic, live elimination voting.",
    description:
      "Rebuttal eliminations online, then a live final showdown. Shortlisted speakers advance through live Instagram voting.",
    category: "Speaking",
    status: "upcoming",
    mode: "Online",
    startDate: "2027-06-20T18:00:00+05:30",
    endDate: "2027-06-27T21:00:00+05:30",
    teamSize: "Solo",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Rebuttal", "Live voting", "Finals"],
  },
  {
    id: "chalo-sansad-2027",
    title: "Chalo Sansad — National Education Reform Challenge",
    tagline: "A one-page reform proposal that reaches the people who can act on it.",
    description:
      "Write a one-page proposal on a real problem in India's education system, then present the Student Education Reform Charter at Jantar Mantar, New Delhi.",
    category: "Strategy",
    status: "upcoming",
    mode: "On-ground",
    city: "New Delhi",
    startDate: "2027-07-20T09:00:00+05:30",
    endDate: "2027-07-20T18:00:00+05:30",
    teamSize: "1–4 members",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Policy", "Jantar Mantar", "Charter"],
  },
  {
    id: "core-committees-2027",
    title: "National Core Committees 2027–28",
    tagline: "Lead a national committee — not just join one.",
    description:
      "A multi-stage selection challenge: screening form, a five-minute pitch and an interview. Selected members run committees for a full tenure, from events to partnerships.",
    category: "Leadership",
    status: "upcoming",
    mode: "Online",
    startDate: "2027-08-15T10:00:00+05:30",
    endDate: "2027-09-30T20:00:00+05:30",
    teamSize: "Individual",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["Pitch round", "Tenure 12 months", "National"],
  },
  {
    id: "speaking-battle-2",
    title: "Speaking Battle 2.0 — TurnCoat · MockPress · JAM",
    tagline: "Three formats, one stage, zero hesitation.",
    description:
      "TurnCoat (switch sides mid-argument), MockPress (face the press under pressure) and JAM (one minute, one topic, zero pauses).",
    category: "Speaking",
    status: "closed",
    mode: "Online",
    startDate: "2026-11-08T18:00:00+05:30",
    endDate: "2026-11-09T21:00:00+05:30",
    teamSize: "Solo",
    fee: "Free",
    registerUrl: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
    tags: ["TurnCoat", "MockPress", "JAM"],
    result: "TurnCoat 2.0 — Kuldeep Tiwari · MockPress 2.0 — Ojasev Goel · JAM 2.0 — Kuldeep Tiwari",
  },
];

export const featuredEvent = events.find((e) => e.featured) ?? events[0];
