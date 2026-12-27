import { useMemo } from "react";
import { MotionConfig } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Onward } from "../components/Onward";
import { AboutHero } from "../components/about/AboutHero";
import { AboutTextProvider, Text } from "../components/about/AboutText";
import { Capabilities } from "../components/about/Capabilities";
import { Credentials } from "../components/about/Credentials";
import { Evolution } from "../components/about/Evolution";
import { Formation } from "../components/about/Formation";
import { Leadership } from "../components/about/Leadership";
import { Method } from "../components/about/Method";
import { Philosophy } from "../components/about/Philosophy";
import { Research } from "../components/about/Research";
import { usePageTitle } from "../components/usePageTitle";
import { useCaseStudies, usePortfolio } from "../components/work/usePortfolio";
import { useCMS } from "../contexts/CMSContext";
import { publishedEssays } from "../data/journal";

export default function About() {
  const { store } = useCMS();
  const projects = usePortfolio();
  const caseStudies = useCaseStudies();
  const essays = useMemo(() => publishedEssays(store), [store]);
  usePageTitle("About");
  return (
    <MotionConfig reducedMotion="user">
      <AboutTextProvider>
        <div data-sticky-page className="min-h-screen bg-background">
          <Navigation />
          <main>
            <AboutHero />
            <Formation />
            <Evolution projects={projects} />
            <Leadership />
            <Philosophy projects={caseStudies} essays={essays} />
            <Method />
            <Capabilities projects={projects} />
            <Research projects={caseStudies} />
            <Credentials />
            <Onward
              label="Continue"
              links={[
                { to: "/work", title: "Selected Work & Research", text: <Text section="invitation" field="work" /> },
                { to: "/blog", title: "Essays & Publications", text: <Text section="invitation" field="writing" /> },
                { to: "/contact", title: "Start a conversation", text: <Text section="invitation" field="contact" /> },
              ]}
            />
          </main>
          <Footer />
        </div>
      </AboutTextProvider>
    </MotionConfig>
  );
}
