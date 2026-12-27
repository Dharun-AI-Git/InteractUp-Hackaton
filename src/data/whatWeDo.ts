export type WhatWeDoItem = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  icon: string;
  span: "wide" | "normal";
  stat?: string;
};

export const whatWeDo: WhatWeDoItem[] = [
  {
    id: "hackathons",
    title: "Hackathons",
    kicker: "National build sprints",
    description:
      "Multi-round national hackathons with real briefs. The Nexus Hackathon asks teams to redesign a live organisation's digital identity — then hands the teams that advance a new brief for the next round.",
    icon: "trophy",
    span: "wide",
    stat: "3 rounds",
  },
  {
    id: "workshops",
    title: "Workshops",
    kicker: "Fluency, valuation, AI",
    description:
      "Weekly fluency batches, Mind Nutrients sessions on valuation and AI tools, and impromptu debates that dissolve stage fear. Always free.",
    icon: "mic",
    span: "normal",
    stat: "Every weekend",
  },
  {
    id: "community",
    title: "Community",
    kicker: "6,000+ members",
    description:
      "Students from every discipline, working professionals and founders in one room — weekend sessions, city meets and honest peer feedback.",
    icon: "users",
    span: "normal",
    stat: "6,000+ members",
  },
  {
    id: "partnerships",
    title: "Partnerships",
    kicker: "Colleges & companies",
    description:
      "45+ campus chapters, corporate collaborations and live projects — mystery, stock and fixed-asset audits executed by trained student cohorts in 45+ cities.",
    icon: "handshake",
    span: "wide",
    stat: "45+ cities",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    kicker: "Startup lab & pitching",
    description:
      "Pitch competitions, an international testing ground for new ideas, and InspireTalk sessions with the founders and operators who have done it.",
    icon: "rocket",
    span: "wide",
    stat: "Pitch & test",
  },
  {
    id: "campus-chapters",
    title: "Campus Chapters",
    kicker: "Run it on your campus",
    description:
      "A ready-made playbook, a national calendar of competitions, and student leaders who run their own events.",
    icon: "graduation",
    span: "normal",
    stat: "45+ chapters",
  },
];
