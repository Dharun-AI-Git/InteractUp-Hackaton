export type Audience = {
  id: string;
  label: string;
  headline: string;
  blurb: string;
  points: { title: string; text: string }[];
  cta: string;
  ctaHref: string;
  stat: { value: string; label: string };
  accent: "violet" | "cyan" | "amber" | "emerald";
};

export const audiences: Audience[] = [
  {
    id: "students",
    label: "Students & young professionals",
    headline: "Speak before you feel ready.",
    blurb:
      "A 100% free community for every discipline — engineering, medical, law, management, commerce, arts. Weekly practice, national contests and real work.",
    points: [
      { title: "Fluency batches", text: "Weekly certified sessions that dissolve stage fear." },
      { title: "Speaking battles", text: "TurnCoat, MockPress, JAM, extempore and debates." },
      { title: "Live projects", text: "Audits and field research you can put on a CV." },
      { title: "Mock interviews & CV reviews", text: "Feedback from people who have been on the panel." },
    ],
    cta: "Join the community — free",
    ctaHref: "/#join",
    stat: { value: "6,000+", label: "members" },
    accent: "violet",
  },
  {
    id: "colleges",
    label: "Colleges & institutions",
    headline: "Give your campus a stage that runs itself.",
    blurb:
      "A ready-made chapter format, a national network of student leaders and a calendar of competitions your students can enter without leaving campus.",
    points: [
      { title: "Campus chapters", text: "45+ chapters running their own events with our playbook." },
      { title: "Campus activation", text: "Product launches and awareness drives with trained cohorts." },
      { title: "Faculty partnerships", text: "Co-branded contests and speaker sessions." },
      { title: "Placement-ready students", text: "Communication, strategy and field experience." },
    ],
    cta: "Start a campus chapter",
    ctaHref: "/#partner",
    stat: { value: "45+", label: "chapters" },
    accent: "cyan",
  },
  {
    id: "companies",
    label: "Companies & partners",
    headline: "A pan-India field force that already knows the brief.",
    blurb:
      "Multidisciplinary student cohorts execute on-ground work across 45+ cities — audits, research, activations — with structured reporting.",
    points: [
      { title: "Mystery audit", text: "Customer experience checks across branches and stores." },
      { title: "Fixed asset & stock audit", text: "Verification, tagging and location reconciliation." },
      { title: "Market & youth research", text: "Primary field surveys and consumer insight." },
      { title: "Brand activations", text: "Campus outreach, launches and managed competitions." },
    ],
    cta: "Request a partner demo",
    ctaHref: "/#partner",
    stat: { value: "45+", label: "cities" },
    accent: "amber",
  },
  {
    id: "communities",
    label: "Communities & founders",
    headline: "Bring your people; find the next ones.",
    blurb:
      "Communities, event participants and aspiring entrepreneurs use InteractUp as a testing ground — pitch an idea, run a meetup, find collaborators.",
    points: [
      { title: "InteractUp Professionals", text: "City and domain circles with referrals and meetups." },
      { title: "Startup testing ground", text: "Pitch competitions and an international test audience." },
      { title: "InspireTalk", text: "Candid sessions with founders, VPs and industry leaders." },
      { title: "Global meets", text: "Monthly online meets across time zones." },
    ],
    cta: "Host or partner an event",
    ctaHref: "/#partner",
    stat: { value: "8", label: "programmes" },
    accent: "emerald",
  },
];
