export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  city: string;
  accent: "violet" | "cyan" | "amber";
};

/** Sample member voices — replace with real quotes before launch. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "I joined to fix my stage fear. Three months later I was arguing both sides of a TurnCoat round in front of a hundred people.",
    name: "Ananya R.",
    role: "B.Tech CSE, 3rd year",
    city: "Coimbatore",
    accent: "violet",
  },
  {
    quote:
      "The fluency batch is the only Sunday habit that has ever stuck. No fee, no fluff, just speaking every week.",
    name: "Rahul M.",
    role: "CA finalist",
    city: "Pune",
    accent: "cyan",
  },
  {
    quote:
      "My first mystery audit put me in a store with a checklist, a camera and a deadline. That is a real interview answer now.",
    name: "Sneha K.",
    role: "B.Com, 2nd year",
    city: "Bengaluru",
    accent: "amber",
  },
  {
    quote:
      "STRAT-X made us defend a strategy to a jury and then go execute it for a month. Nothing in a classroom does that.",
    name: "Arjun V.",
    role: "MBA, 1st year",
    city: "Delhi NCR",
    accent: "violet",
  },
  {
    quote:
      "As a working professional I came for the network. I stayed for the referrals and the people who actually reply.",
    name: "Priya S.",
    role: "Product analyst",
    city: "Hyderabad",
    accent: "cyan",
  },
  {
    quote:
      "Our campus chapter started with five students and one room. Now we run speaking battles for the whole college.",
    name: "Mohammed F.",
    role: "Campus chapter lead",
    city: "Kolkata",
    accent: "amber",
  },
  {
    quote:
      "The theatre group taught me pacing. My JAM score jumped because I finally stopped rushing.",
    name: "Ishita D.",
    role: "BA English, 2nd year",
    city: "Jaipur",
    accent: "violet",
  },
  {
    quote:
      "Chalo Sansad was the first time an idea of mine turned into a charter someone with power to act actually read.",
    name: "Karthik N.",
    role: "Law student",
    city: "Chennai",
    accent: "cyan",
  },
];
