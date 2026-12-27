import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { JourneySection } from "@/components/sections/JourneySection";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Events } from "@/components/sections/Events";
import { AudienceTabs } from "@/components/sections/AudienceTabs";
import { Testimonials } from "@/components/sections/Testimonials";
import { TimelineRounds } from "@/components/sections/TimelineRounds";
import { Impact } from "@/components/sections/Impact";
import { Join } from "@/components/sections/Join";
import { Partner } from "@/components/sections/Partner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <JourneySection />
      <WhatWeDo />
      <Events />
      <AudienceTabs />
      <Testimonials />
      <TimelineRounds />
      <Impact />
      <Join />
      <Partner />
    </>
  );
}
