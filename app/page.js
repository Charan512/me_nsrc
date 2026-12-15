import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import { projects } from "@/data/projects";

function Divider() {
  return (
    <div className="max-w-5xl mx-auto px-6 md:px-12">
      <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
    </div>
  );
}

const faqs = [
  {
    question: "Who is Sri Ram Charan Nalla (nsrcharan)?",
    answer:
      "Sri Ram Charan Nalla (nsrcharan) is an AI engineer and full-stack developer studying AI & ML at SRKR Engineering College. He builds production web applications, Flutter mobile apps, machine learning pipelines, and multi-agent LLM systems using React, Next.js, FastAPI, Node.js, and MongoDB.",
  },
  {
    question: "What kind of AI and full-stack projects has Sri Ram Charan built?",
    answer:
      "He has shipped end-to-end systems including TalentRadar (a 5-agent AI recruiting pipeline with ChromaDB), AyuSethu (a 92-species medicinal plant traceability platform with 96.6% ML accuracy), Soul Connect (an NLP mental health assistant), SmartSpend (receipt OCR finance tracker), and Mana Hospitals.",
  },
  {
    question: "Is Sri Ram Charan Nalla available for internships, freelance, or full-time roles?",
    answer:
      "Yes, Sri Ram Charan Nalla is open to software engineering, AI/ML engineering, and full-stack internships, freelance product builds, and full-time roles. He has prior experience as an AI Intern at Stikbook Inc., AI Training Specialist at Deccan AI, and AI/ML Intern at Shamgar Software Solutions.",
  },
];

export default function Home() {
  // Generate structured data for projects
  const softwareAppSchema = projects.map(p => ({
    "@type": "SoftwareApplication",
    "name": p.title,
    "description": p.metaDescription || p.description,
    "applicationCategory": "WebApplication",
    "url": p.demoUrl || p.github,
    "offers": {
      "@type": "Offer",
      "price": "0"
    }
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": softwareAppSchema.map((schema, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": schema
    }))
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-28 bg-bg relative" id="about">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-start lg:items-center">
          <div className="w-full pr-0 lg:pr-10">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">About Me</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-accent to-purple-500 rounded-full mb-10"></div>

            <div className="pl-6 border-l-2 border-accent/30 space-y-8">
              <p className="text-xl md:text-2xl text-txt-mid leading-relaxed font-medium">
                I'm Sri Ram Charan Nalla, a 3rd year AI &amp; ML student at SRKR Engineering College. I work across full-stack web development, machine learning, and agentic AI systems.
              </p>
              <p className="text-lg md:text-xl text-txt-dim leading-relaxed">
                I like building complete products: React frontends, Node.js and FastAPI services, Flutter apps, ML pipelines, and LLM-powered agents that can reason through workflows instead of just responding to prompts. I care about reliable architecture, clean implementation, and AI features that are useful in real product contexts.
              </p>
            </div>
          </div>

          <div className="relative w-full mt-4 lg:mt-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/5 blur-[100px] rounded-full -z-10 pointer-events-none mix-blend-screen"></div>

            <div className="grid grid-cols-2 gap-3 md:gap-6">
              <div className="bg-bg2/80 backdrop-blur-md border border-white/5 p-5 md:p-8 rounded-2xl md:rounded-3xl text-center hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_20px_40px_-15px_rgba(59,158,255,0.3)] transition-all duration-500 group">
                <div className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 mb-2 md:mb-4 group-hover:from-accent group-hover:to-purple-400 transition-all">Full-Stack</div>
                <div className="text-[10px] md:text-xs tracking-widest text-txt-dim font-mono uppercase">React / Node / FastAPI</div>
              </div>
              <div className="bg-bg2/80 backdrop-blur-md border border-white/5 p-5 md:p-8 rounded-2xl md:rounded-3xl text-center hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.3)] transition-all duration-500 group">
                <div className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 mb-2 md:mb-4 group-hover:from-purple-400 group-hover:to-pink-400 transition-all">AI / ML</div>
                <div className="text-[10px] md:text-xs tracking-widest text-txt-dim font-mono uppercase">Vision / NLP / Agents</div>
              </div>
              <div className="bg-bg2/80 backdrop-blur-md border border-white/5 p-5 md:p-8 rounded-2xl md:rounded-3xl text-center hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.3)] transition-all duration-500 group">
                <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 mb-2 md:mb-4 group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all">8.71</div>
                <div className="text-[10px] md:text-xs tracking-widest text-txt-dim font-mono uppercase">Current CGPA</div>
              </div>
              <div className="bg-bg2/80 backdrop-blur-md border border-white/5 p-5 md:p-8 rounded-2xl md:rounded-3xl text-center hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_-15px_rgba(244,63,94,0.3)] transition-all duration-500 group relative">
                <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 mb-2 md:mb-4 group-hover:from-rose-400 group-hover:to-orange-400 transition-all">∞</div>
                <div className="text-[10px] md:text-xs tracking-widest text-txt-dim font-mono uppercase">Learning Loop</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />
      <Projects />
      <Divider />
      <Experience />
      <Divider />
      <Achievements />
      <Divider />

      {/* Direct-Answer / FAQ Section for Answer Engine Optimization */}
      <section id="faq" className="max-w-5xl mx-auto px-6 md:px-12 py-20">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">/ overview</p>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-8">
          Quick Answers
        </h2>
        <div className="grid gap-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-bg2/60 p-6 backdrop-blur-md"
            >
              <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
              <p className="text-sm md:text-base text-txt-mid leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />
      <Contact />
    </>
  );
}
