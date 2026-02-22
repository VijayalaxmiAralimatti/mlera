"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const problems = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Scattered Resources",
    desc: "Hundreds of tutorials with no clear order — learners waste time deciding what to study next.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Jargon Without Context",
    desc: "Dense terminology with no approachable explanations leaves beginners stuck and discouraged.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Passive Consumption",
    desc: "Most platforms push videos. Without guided practice, knowledge doesn't convert to skill.",
  },
];

const audiences = [
  {
    emoji: "🎓",
    label: "College Students",
    desc: "Building a foundation before entering industry",
  },
  {
    emoji: "🔄",
    label: "Career Switchers",
    desc: "Transitioning into AI/ML from other fields",
  },
  {
    emoji: "💻",
    label: "Developers",
    desc: "Adding ML to their existing technical skill set",
  },
  {
    emoji: "🚀",
    label: "Curious Beginners",
    desc: "Anyone who wants to understand AI from the ground up",
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const subRef = useRef(null);
  const cardsRef = useRef([]);
  const solutionRef = useRef(null);
  const solutionLeftRef = useRef(null);
  const solutionRightRef = useRef(null);
  const audienceSectionRef = useRef(null);
  const audienceCardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge + subtitle fade up
      gsap.from([badgeRef.current, subRef.current], {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.15,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: badgeRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Problem cards stagger up from below
      const cards = cardsRef.current.filter(Boolean);
      if (cards.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 65,
          duration: 0.7,
          stagger: 0.13,
          immediateRender: false,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cards[0],
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      }

      // Solution block — left slides from left, right from right
      gsap.from(solutionLeftRef.current, {
        opacity: 0,
        x: -70,
        duration: 0.85,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: solutionRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });
      gsap.from(solutionRightRef.current, {
        opacity: 0,
        x: 70,
        duration: 0.85,
        delay: 0.1,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: solutionRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Audience heading fade
      gsap.from(audienceSectionRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: audienceSectionRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Audience cards pop + scale in
      const aCards = audienceCardsRef.current.filter(Boolean);
      if (aCards.length) {
        gsap.from(aCards, {
          opacity: 0,
          scale: 0.8,
          y: 30,
          duration: 0.5,
          stagger: 0.09,
          immediateRender: false,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: aCards[0],
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      }

      // Force ScrollTrigger to recalculate after Next.js DOM layout settles
      setTimeout(() => ScrollTrigger.refresh(), 200);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="section-padding bg-white relative"
      aria-labelledby="about-heading"
      ref={sectionRef}
    >
      <MouseBackground variant="light" />
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            ref={badgeRef}
            className="badge bg-rose-50 text-rose-600 border border-rose-200 mb-4"
          >
            The Problem
          </span>
          <SplitText
            id="about-heading"
            as="h2"
            text="Learning ML shouldn't feel like navigating a maze."
            className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance"
            stagger={0.055}
            start="top 82%"
          />
          <p ref={subRef} className="mt-4 text-slate-600 text-lg leading-relaxed">
            Most learners quit ML not because it&apos;s too hard — but because
            the available resources are unstructured, overwhelming, and
            disconnected from real outcomes.
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {problems.map((p, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="card h-full"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-50 text-rose-500 mb-4">
                {p.icon}
              </span>
              <h3 className="text-base font-bold text-slate-800 mb-2">{p.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Solution statement */}
        <div
          ref={solutionRef}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 p-8 md:p-12 mb-20"
        >
          <div
            className="absolute top-0 right-0 w-64 h-64 bg-teal-100 rounded-full blur-3xl opacity-40"
            aria-hidden="true"
          />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div ref={solutionLeftRef}>
              <span className="badge bg-teal-100 text-teal-700 border border-teal-200 mb-4">
                MLera&apos;s Answer
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight text-balance">
                One structured path.{" "}
                <span className="gradient-text">Zero confusion.</span>
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed">
                MLera is built under{" "}
                <strong className="text-slate-800">
                  IIIT Dharwad Research Park (IDRP)
                </strong>{" "}
                to solve exactly this — curated learning paths, concept-first
                teaching, and a built-in lexicon that removes the jargon
                barrier at every step.
              </p>
            </div>
            <div ref={solutionRightRef} className="grid grid-cols-2 gap-3">
              {[
                { label: "Curated Paths", icon: "🗺️" },
                { label: "Concept Clarity", icon: "💡" },
                { label: "Built-in Lexicon", icon: "📖" },
                { label: "Guided Practice", icon: "✏️" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white shadow-sm text-center"
                >
                  <span
                    className="text-2xl mb-2 block"
                    role="img"
                    aria-label={item.label}
                  >
                    {item.icon}
                  </span>
                  <span className="text-xs font-semibold text-slate-700">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Who it's for */}
        <div ref={audienceSectionRef} className="text-center mb-10">
          <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
            Who It&apos;s For
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-slate-900">
            Built for every kind of learner
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {audiences.map((a, i) => (
            <div
              key={i}
              ref={(el) => (audienceCardsRef.current[i] = el)}
              className="card text-center group hover:-translate-y-1 transition-transform duration-300"
            >
              <span
                className="text-4xl mb-3 block"
                role="img"
                aria-label={a.label}
              >
                {a.emoji}
              </span>
              <h4 className="font-bold text-slate-800 text-sm mb-1">{a.label}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
