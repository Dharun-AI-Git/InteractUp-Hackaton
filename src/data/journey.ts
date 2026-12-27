export type JourneyNode = {
  year: string;
  title: string;
  text: string;
  metric?: string;
};

export const journey: JourneyNode[] = [
  {
    year: "2025",
    title: "A free room in Delhi",
    text: "InteractUp starts as a weekend room where you speak before you feel ready — no fee, no gatekeeping.",
    metric: "Founded",
  },
  {
    year: "2025",
    title: "Fluency batches & speaking battles",
    text: "Weekly certified fluency batches, TurnCoat debates, MockPress and JAM become the core ritual.",
    metric: "Every weekend",
  },
  {
    year: "2026",
    title: "45+ campus chapters",
    text: "Students take the format to their own colleges — chapters run their own competitions and activations.",
    metric: "45+ campuses",
  },
  {
    year: "2026",
    title: "6,000+ members",
    text: "Engineering, medical, law, management, commerce, arts — and working professionals and founders alongside them.",
    metric: "6,000+",
  },
  {
    year: "2026",
    title: "National competitions & live projects",
    text: "STRAT-X, SIGNAL, Chalo Sansad, the Nexus Hackathon — and multi-city audits executed by student cohorts.",
    metric: "45+ cities",
  },
  {
    year: "2027",
    title: "Global meets & the next chapter",
    text: "Monthly international online meets, alumni pathways and a wider testing ground for young builders.",
    metric: "Worldwide",
  },
];
