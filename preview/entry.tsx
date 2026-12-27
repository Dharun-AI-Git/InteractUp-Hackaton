import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
import "./preview.css";

function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <Navbar />
        <main id="main">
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
        </main>
        <Footer />
      </SmoothScroll>
    </ThemeProvider>
  );
}

const el = document.getElementById("root");
if (el) createRoot(el).render(<App />);
