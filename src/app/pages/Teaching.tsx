import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Download, GraduationCap, BookOpen, Compass } from "lucide-react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { studioBriefs, essays } from "../data/essays";

const courses = [
  "Design Foundations",
  "Design Research Methods",
  "Interaction & UI/UX Design",
  "Design Systems",
  "Information Architecture",
  "Visual Communication",
  "Experience & Spatial Design",
  "Making & Digital Fabrication",
  "Design for Governance & DPI",
  "Human–AI Collaboration",
];

const teaching = [
  {
    where: "Svadharma Design Programme",
    when: "2025 – present",
    what: "Building an Indic design education programme, with Kuteeram as its field campus. A founding framework sets out its philosophy, pedagogy and areas of practice.",
  },
  {
    where: "Kuteeram Internship 2026",
    when: "Nov 2026 – present",
    what: "Pilot programme in Rural Ecology & Sustainable Living. I designed five tracks (ecotourism, agroforestry, vernacular architecture, livelihoods, documentation), wrote the call and set up selection.",
  },
  {
    where: "Pinaca Technologies",
    when: "Dec 2023 – Nov 2025",
    what: "Mentored six designers through regular critique. My critique and UX review framework was adopted across three products and cut rework by about 30%.",
  },
  {
    where: "Bhanumati Neelayam, Hyderabad",
    when: "2017 – 2022",
    what: "Designed a rooftop play and learning space for children.",
  },
];

const research = [
  {
    title: "Designing for national interest",
    text: "Security, law and order, cybersecurity, 5G and electronic warfare, investigative tools and government agencies. Grounded in my work at Pinaca Technologies and Saptang Labs.",
  },
  {
    title: "Designing for the public",
    text: "Digital public infrastructure and government services: citizen trust, accessibility and adoption at scale. This is my proposed doctoral research.",
  },
  {
    title: "Indic design frameworks",
    text: "Through play, spaces, stories and experiences: Game of Trust, Kashi, Kuteeram, Anandamath and the Svadharma Design Programme.",
  },
];

const education = [
  {
    degree: "PG Diploma in Public Leadership",
    school: "Rashtram School of Public Leadership, Rishihood University",
    years: "2021 – 2022",
  },
  {
    degree: "M.Des, New Media",
    school: "National Institute of Design, Gandhinagar",
    years: "2014 – 2017",
    note: "Graduation project: Swayambhu Life, an Indic approach to building social capital.",
  },
  {
    degree: "BFA, Applied Arts",
    school: "Goa College of Art",
    years: "2007 – 2011",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionTitle({ icon: Icon, children }: { icon: typeof BookOpen; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <Icon size={22} className="text-primary" />
      <h2 className="text-3xl md:text-4xl font-medium">{children}</h2>
    </div>
  );
}

export default function Teaching() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="max-w-5xl mx-auto px-6 lg:px-12 pt-32 pb-16">
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-medium mb-8">Teaching & Research</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            I want to train designers for the contexts that matter: the public and national systems people
            depend on and cannot leave. So far my teaching has happened inside practice: mentoring designers
            through a critique framework I built, designing the Kuteeram Internship, building the Svadharma
            Design Programme, and writing {studioBriefs.length} studio briefs a class can take on.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="/Kamat_Vibhav_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={18} /> Download CV (PDF)
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border font-medium hover:border-primary/50 transition-colors"
            >
              Invite me for a lecture, jury or workshop <ArrowRight size={18} />
            </Link>
          </div>
        </motion.header>

        <section className="mb-20">
          <SectionTitle icon={BookOpen}>Courses I can teach</SectionTitle>
          <ul className="flex flex-wrap gap-3">
            {courses.map((c) => (
              <li key={c} className="px-4 py-2 rounded-full border border-border text-sm">
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-20">
          <SectionTitle icon={Compass}>Studio briefs</SectionTitle>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-6">
            {studioBriefs.length} briefs of 6 to 10 weeks, each built on a real, dated situation in Goa, Maharashtra,
            Karnataka, Gujarat, Delhi or across India: a stopped benefit payment, an undertrial no one is tracking,
            crowd safety at the Nashik Kumbh. Each names the user, the design question, what students would make,
            partners to approach and a week-by-week plan, and each closes one of my {essays.length} essays.
          </p>
          <Link to="/briefs" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
            Browse the studio briefs <ArrowRight size={16} />
          </Link>
        </section>

        <section className="mb-20">
          <SectionTitle icon={GraduationCap}>Teaching in practice</SectionTitle>
          <div className="space-y-8">
            {teaching.map((t) => (
              <div key={t.where} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-8 border-t border-border pt-6">
                <div>
                  <div className="font-medium">{t.where}</div>
                  <div className="text-sm text-muted-foreground">{t.when}</div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{t.what}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <SectionTitle icon={Compass}>Research interests</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {research.map((r, i) => (
              <div key={r.title} className="rounded-2xl border border-border p-8">
                <div className="text-sm text-muted-foreground mb-3">0{i + 1}</div>
                <h3 className="text-xl font-medium mb-3">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
              Read my essays <ArrowRight size={16} />
            </Link>
          </p>
        </section>

        <section>
          <SectionTitle icon={GraduationCap}>Education</SectionTitle>
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.degree} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-8 border-t border-border pt-6">
                <div className="text-sm text-muted-foreground">{e.years}</div>
                <div>
                  <div className="font-medium">{e.degree}</div>
                  <div className="text-muted-foreground">{e.school}</div>
                  {e.note && <div className="text-sm text-muted-foreground mt-1">{e.note}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
