export const site = {
  name: "InteractUp",
  legalName: "InteractUp Foundation",
  tagline: "Don't just watch. Jump in.",
  description:
    "A 100% free, national-level youth community for public speaking, leadership, live projects and real-world exposure — 6,000+ members across 45+ campuses.",
  url: "https://www.interactup.in",
  email: "interactup00@gmail.com",
  whatsapp: "https://chat.whatsapp.com/IXtmc2ymExYL1TvbwI3ThM",
  hackathonWhatsapp: "https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh",
  linkedin: "https://www.linkedin.com/company/interactup",
  unstop: "https://unstop.com/o/interactup",
  hq: "New Delhi, India",
  founded: 2025,
} as const;

export const navLinks = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Programmes", href: "/#programmes", id: "programmes" },
  { label: "Events", href: "/#events", id: "events" },
  { label: "For you", href: "/#audiences", id: "audiences" },
  { label: "Impact", href: "/#impact", id: "impact" },
  { label: "Partner", href: "/#partner", id: "partner" },
] as const;

export const stats = [
  { label: "Community members", value: 6000, suffix: "+", note: "students, professionals & founders" },
  { label: "Campus chapters", value: 45, suffix: "+", note: "colleges across India" },
  { label: "Cities reached", value: 45, suffix: "+", note: "pan-India live projects" },
  { label: "Programmes", value: 8, suffix: "", note: "free, always" },
] as const;

export const socials = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "WhatsApp", href: site.whatsapp },
  { label: "Unstop", href: site.unstop },
  { label: "Email", href: `mailto:${site.email}` },
] as const;
