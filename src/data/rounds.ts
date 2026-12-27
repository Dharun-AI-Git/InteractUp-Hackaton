export type Round = {
  id: string;
  label: string;
  title: string;
  window: string;
  text: string;
  detail: string;
};

export const rounds: Round[] = [
  {
    id: "round-1",
    label: "Round 1",
    title: "Reimagine interactup.in",
    window: "25 Nov — 31 Dec 2026",
    text: "Explore the existing site, then redesign, develop and deploy your own version of InteractUp.",
    detail:
      "Judged on UI/UX, originality, interactivity, usefulness across four audiences, and how it runs on a real device.",
  },
  {
    id: "round-2",
    label: "Round 2",
    title: "The next brief",
    window: "Announced to those who advance",
    text: "A fresh project challenge lands in your inbox — new problem, new constraints, same team.",
    detail: "Brief and judging criteria are shared with the shortlisted teams only.",
  },
  {
    id: "round-3",
    label: "Round 3",
    title: "Grand finale",
    window: "Final build & pitch",
    text: "The last build, presented live. One winning team takes the title.",
    detail: "Finalists pitch their work and defend the decisions behind it.",
  },
];
