import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "FAQ | Sri Ram Charan Nalla (nsrcharan)",
  description:
    "Frequently asked questions about Sri Ram Charan Nalla (nsrcharan) — AI/ML projects, full-stack engineering experience, and availability.",
  alternates: {
    canonical: "https://nsrcharan.vercel.app/faq",
  },
};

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

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <article className="min-h-screen bg-bg text-txt pt-32 pb-24 px-4 md:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-txt-dim hover:text-accent transition-colors mb-8 font-mono text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">/ faq</p>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-10 tracking-tight">
          Frequently Asked Questions
        </h1>

        <div className="grid gap-6">
          {faqs.map((faq) => (
            <section
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-bg2/60 p-6 md:p-8 backdrop-blur-md"
            >
              <h2 className="text-xl font-bold text-white mb-3">{faq.question}</h2>
              <p className="text-base text-txt-mid leading-relaxed">{faq.answer}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap gap-6 text-sm font-mono text-txt-mid">
          <Link href="/#projects" className="hover:text-accent transition-colors">
            Featured Projects →
          </Link>
          <Link href="/projects/talent-radar" className="hover:text-accent transition-colors">
            TalentRadar Case Study →
          </Link>
          <Link href="/projects/ayusethu" className="hover:text-accent transition-colors">
            AyuSethu Case Study →
          </Link>
        </div>
      </div>
    </article>
  );
}
