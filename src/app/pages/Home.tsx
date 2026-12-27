import { MotionConfig } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { BeyondPractice } from "../components/home/BeyondPractice";
import { Closing } from "../components/home/Closing";
import { Essays } from "../components/home/Essays";
import { Hero } from "../components/home/Hero";
import { HomeContentProvider } from "../components/home/HomeContent";
import { HomeDomains } from "../components/home/HomeDomains";
import { IndependentInitiatives } from "../components/home/IndependentInitiatives";
import { Introduction } from "../components/home/Introduction";
import { PracticeDimensions } from "../components/home/PracticeDimensions";
import { Record } from "../components/home/Record";
import { SignatureWork } from "../components/home/SignatureWork";
import { usePortfolio } from "../components/work/usePortfolio";

export default function Home() {
  const projects = usePortfolio();
  return (
    <MotionConfig reducedMotion="user">
    <HomeContentProvider>
      <div data-home-page className="min-h-screen bg-background">
        <Navigation />
        <main>
          <Hero />
          <Introduction />
          <IndependentInitiatives />
          <SignatureWork projects={projects} />
          <PracticeDimensions projects={projects} />
          <HomeDomains projects={projects} />
          <BeyondPractice projects={projects} />
          <Essays projects={projects} />
          <Record />
          <Closing />
        </main>
        <Footer />
      </div>
    </HomeContentProvider>
    </MotionConfig>
  );
}
