"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    color: "indigo",
    title: "Structured Learning Paths",
    desc: "Every concept is sequenced intentionally. No more wondering what to study next — just follow the path.",
    highlights: ["Prerequisite-based ordering", "Progress checkpoints", "Milestone-based unlocking"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    color: "violet",
    title: "Interactive Guided Practice",
    desc: "Each concept comes with exercises that test understanding, not memorization. Learn by doing.",
    highlights: ["Immediate feedback loops", "Concept-linked exercises", "Difficulty scaling"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "blue",
    title: "Built-in ML Lexicon",
    desc: "Every technical term links to a plain-English definition. No more switching tabs to look things up.",
    highlights: ["200+ ML terms defined", "In-context hover cards", "Progressive terminology"],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    color: "emerald",
    title: "Project-First Learning",
    desc: "End each learning path by building something real. Theory becomes tangible through guided mini-projects.",
    highlights: ["Real ML outputs", "Guided project scaffolding", "Portfolio-ready work"],
  },
];

const colorMap = {
  indigo: {
    bg: "bg-teal-50",
    text: "text-teal-600",
    border: "group-hover:border-teal-200",
    dot: "bg-teal-400",
    badge: "bg-teal-50 text-teal-700",
  },
  violet: {
    bg: "bg-sky-50",
    text: "text-sky-600",
    border: "group-hover:border-sky-200",
    dot: "bg-sky-400",
    badge: "bg-sky-50 text-sky-700",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    border: "group-hover:border-blue-200",
    dot: "bg-blue-400",
    badge: "bg-blue-50 text-blue-700",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    border: "group-hover:border-emerald-200",
    dot: "bg-emerald-400",
    badge: "bg-emerald-50 text-emerald-700",
  },
};

export default function Features() {
  const sectionRef = useRef(null);
  const headingWrapRef = useRef(null);
  const subRef = useRef(null);
  const cardsRef = useRef([]);
  const statsRef = useRef(null);
  const statNumRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtitle fade in
      gsap.from(subRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.2,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingWrapRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Cards: even indices slide from left, odd from right
      const cardEls = cardsRef.current.filter(Boolean);
      cardEls.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          x: i % 2 === 0 ? -50 : 50,
          y: 30,
          duration: 0.75,
          immediateRender: false,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      });

      // Stats row — counter animation
      const statData = ["8", "100", "0"];
      const statSuffixes = [" min", "%", ""];
      const statPrefixes = ["< ", "", ""];
      const statNumEls = statNumRefs.current.filter(Boolean);
      statNumEls.forEach((el, i) => {
        const to = parseInt(statData[i], 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 1.4,
          ease: "power2.out",
          onUpdate() {
            el.textContent =
              statPrefixes[i] + Math.round(obj.v) + statSuffixes[i];
          },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      });

      setTimeout(() => ScrollTrigger.refresh(), 200);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      className="section-padding bg-slate-50 relative"
      aria-labelledby="features-heading"
      ref={sectionRef}
    >
      <MouseBackground variant="soft" />
      <div className="section-container relative z-10">
        {/* Header */}
        <div
          ref={headingWrapRef}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="badge bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            Platform Features
          </span>
          <SplitText
            id="features-heading"
            as="h2"
            text="Everything you need to actually understand ML."
            className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance"
            stagger={0.05}
            start="top 82%"
          />
          <p ref={subRef} className="mt-4 text-slate-500 text-lg leading-relaxed">
            No filler. No fluff. Four core pillars that transform how you learn
            machine learning — from passive watcher to confident builder.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => {
            const c = colorMap[feature.color];
            return (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`card flex flex-col gap-4 cursor-default border border-slate-100 ${c.border} transition-all hover:-translate-y-1.5 hover:shadow-md duration-300`}
              >
                <div className={`w-12 h-12 rounded-2xl ${c.bg} ${c.text} flex items-center justify-center flex-shrink-0`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
                <ul className="mt-auto space-y-1.5" aria-label={`${feature.title} highlights`}>
                  {feature.highlights.map((h, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-slate-500">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom stat row */}
        <div
          ref={statsRef}
          className="mt-14 flex flex-wrap justify-center gap-6 md:gap-12"
        >
          {[
            { display: "< 8 min", label: "avg. lesson length" },
            { display: "100%", label: "beginner-accessible" },
            { display: "0 prerequisites", label: "to get started" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p
                ref={(el) => (statNumRefs.current[i] = el)}
                className="text-2xl font-black gradient-text"
              >
                {stat.display}
              </p>
              <p className="text-xs text-slate-400 font-medium mt-0.5 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
