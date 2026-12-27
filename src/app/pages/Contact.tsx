import { MotionConfig } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Onward } from "../components/Onward";
import { ContactTextProvider, Text, useContactContent } from "../components/contact/ContactText";
import { CONTACT_EMAIL, EnquiryForm } from "../components/contact/EnquiryForm";
import { Meeting } from "../components/contact/Meeting";
import { PROFILES } from "../components/home/Hero";
import { TEXT_LINK } from "../components/links";
import { usePageTitle } from "../components/usePageTitle";
import { AccentLine, Reveal } from "../components/work/Reveal";
import { useCMS } from "../contexts/CMSContext";
import { aboutPageContent } from "../data/aboutContent";
import { ENGAGEMENTS } from "../data/homeContent";

export default function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <ContactTextProvider><Page /></ContactTextProvider>
    </MotionConfig>
  );
}

function Page() {
  const { store } = useCMS();
  usePageTitle(useContactContent().content.page.title.replace(/\.$/, ""));
  return (
    <div data-sticky-page className="min-h-screen bg-background">
      <Navigation />
      <main>
        <header className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 lg:pt-44 grid lg:grid-cols-12 gap-x-8 lg:items-end">
          <Reveal className="lg:col-span-8">
            <AccentLine width={80} className="mb-8" />
            <h1 className="text-[46px] md:text-[72px] lg:text-[96px] font-medium leading-[0.96] tracking-[-0.047em] text-balance"><Text section="page" field="title" /></h1>
          </Reveal>
          <Reveal delay={0.15} className="hidden lg:block lg:col-span-4"><Meeting className="w-full" /></Reveal>
        </header>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-9 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-16">
          <Reveal className="lg:col-span-5 lg:pr-8">
            <p className="text-[19px] lg:text-[22px] leading-[1.5] tracking-[-0.008em] max-w-[44ch]"><Text section="page" field="description" /></p>

            <div className="mt-10 lg:mt-12">
              <h2 className="text-[16px] font-normal text-muted-foreground">Write to me directly</h2>
              <p className="mt-1"><a href={`mailto:${CONTACT_EMAIL}`} className={`inline-flex items-center min-h-11 text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] ${TEXT_LINK}`}>{CONTACT_EMAIL}</a></p>
              <ul className="mt-3 flex flex-wrap gap-x-7 text-[17px]">
                {PROFILES.map((p) => (
                  <li key={p.label}><a href={p.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center min-h-11 ${TEXT_LINK}`}>{p.label}</a></li>
                ))}
              </ul>
              <p className="mt-4 text-[17px] leading-[1.55] text-muted-foreground">Based in {aboutPageContent(store).hero.location}. Open to working remotely.</p>
            </div>

            <div className="mt-12 lg:mt-16">
              <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-0.02em]">What we might work on</h2>
              <ul className="mt-5 border-b border-border">
                {ENGAGEMENTS.map((e) => <li key={e} className="border-t border-border py-3 text-[18px] leading-[1.5]">{e}</li>)}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-start-7 lg:col-span-6">
            <section aria-labelledby="form-heading" className="border-t border-foreground pt-6">
              <h2 id="form-heading" className="mb-8 text-[30px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.03em]">Prepare a message</h2>
              <EnquiryForm />
            </section>
          </Reveal>
        </div>

        <Onward
          label="Continue"
          links={[
            { to: "/about", title: "About", text: "How the practice was formed, and what guides it" },
            { to: "/work", title: "Selected Work & Research", text: "Projects, research and proposals across four domains" },
            { to: "/blog", title: "Essays & Publications", text: "On design, consequence and the formation of designers" },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
