# Round 1 submission — InteractUp website reimagined

**Challenge:** explore www.interactup.in and redesign, develop and deploy your own version of it.

**What this is:** a complete Next.js 14 (App Router) build in a black / white / low-gold
editorial direction — a typographic hero, scroll-driven 3D journey, live event calendar,
four-audience story, pinned hackathon timeline, impact globe and working forms.
See `README.md` for the architecture, design tokens and deploy steps.

**Visual direction:** monochrome — near-black base `#0A0A0A`, surface `#111111`, white text
`#F5F5F5`, grey hairlines and labels; light theme flips to a warm white base with black ink.
The InteractUp logo (brand speech-bubble artwork, inverted for dark theme) sits in the
navbar and footer. Playfair Display headlines, Inter body. The 3D scenes switch node, fog and particle colours with the theme.

## How it answers the brief

| Brief asks for | Where it lives |
| --- | --- |
| Immersive experience, 3D, animation | `JourneyScene` (scroll-driven 3D nodes + camera rig), `GlobeScene` (particle globe, pulsing city markers) |
| Interactive storytelling | Journey section (scroll moves the camera through 6 milestones), pinned horizontal "Three rounds. One winning team." timeline |
| Creative navigation | Sticky glass navbar with the InteractUp logo, scroll spy, underline, top progress rail, mobile drawer |
| Students & young professionals | Audience tab 1 + Workshops, Community, Live Projects |
| Colleges & institutions | Audience tab 2 + Campus Chapters, partner form, chapter carousel |
| Companies, brands, partners | Audience tab 3 + Partnerships, the six live-project tracks, partner form |
| Communities, participants, entrepreneurs | Audience tab 4 + Entrepreneurship, InspireTalk, global meets |
| Genuinely useful, real logic | Event filter + debounced search, per-second countdowns, validated register modal, validated newsletter + partner forms with success states, scroll spy, theme persistence |
| Accessible | Semantic landmarks, skip link, focus-visible rings, ARIA on tabs/dialogs/forms, keyboard Escape on modal, `prefers-reduced-motion` honoured everywhere |
| Performance | Dynamic-imported 3D (`ssr: false`), `frameloop="never"` when off-screen, capped DPR, code-split `/events` route, scroll progress via refs (no re-renders) |
| Deployable | Zero env vars, `npm run build` works, Vercel preset Next.js |

## Judging checklist you can run in 60 seconds

1. `npm install && npm run build && npm start`
2. Scroll the home page top to bottom — the journey section walks the camera along the
   3D path, the hackathon section pins and scrolls sideways, the globe spins.
3. Open **Events** → filter by "Speaking" → search "audit" → press **Register** → submit
   an empty form (inline errors), then a valid one (success state).
4. Toggle the theme (top right) — the 3D scenes and every surface follow.
5. Turn on OS "reduce motion" (or disable WebGL) and reload — every scene falls back to
   a gradient and all content stays readable and navigable.

## Notes

- Real InteractUp facts (6,000+ members, 45+ campus chapters, STRAT-X
  ₹1,00,000 pool, SIGNAL, Chalo Sansad, the Nexus Hackathon brief) are used as content.
- Dates after December 2026, testimonials and the "we reply in two working days" copy
  are sample data for the demo.
- Forms do not post anywhere yet — swap in an endpoint when the backend is ready.
