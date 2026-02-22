"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    number: "01",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Learn a Concept",
    subtitle: "with Micro-Lessons",
    desc: "Each topic is broken into focused micro-lessons under 8 minutes. Visual explanations, real analogies, and an in-context lexicon make every concept approachable.",
    detail: "New term? Hover it. Confused? The lexicon is one click away.",
    color: "indigo",
  },
  {
    number: "02",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    title: "Practice",
    subtitle: "with Guided Exercises",
    desc: "Apply what you learned immediately through structured exercises. MCQs, fill-in-the-blanks, and notebook-style coding tasks — all guided, all purposeful.",
    detail: "Get instant feedback that explains why, not just what.",
    color: "violet",
  },
  {
    number: "03",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Build",
    subtitle: "a Mini Project",
    desc: "Every learning path ends with a guided mini-project that puts theory to work. Complete it to unlock the next path and add real output to your portfolio.",
    detail: "Something real you built — not just a certificate you watched.",
    color: "blue",
  },
];

const colorMap = {
  indigo: {
    gradient: "from-teal-500 to-teal-600",
    light: "bg-teal-50",
    text: "text-teal-600",
    border: "border-teal-200",
    badge: "bg-teal-100 text-teal-800",
    connector: "bg-teal-200",
  },
  violet: {
    gradient: "from-sky-500 to-sky-600",
    light: "bg-sky-50",
    text: "text-sky-600",
    border: "border-sky-200",
    badge: "bg-sky-100 text-sky-800",
    connector: "bg-sky-200",
  },
  blue: {
    gradient: "from-blue-500 to-blue-600",
    light: "bg-blue-50",
    text: "text-blue-600",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-800",
    connector: "bg-blue-200",
  },
};

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const headingWrapRef = useRef(null);
  const subRef = useRef(null);
  const stepsListRef = useRef(null);
  const progressLineRef = useRef(null);
  const stepCardRefs = useRef([]);
  const orbitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtitle fade in after heading
      gsap.from(subRef.current, {
        opacity: 0,
        y: 22,
        duration: 0.65,
        delay: 0.2,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingWrapRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // *** SCROLL-DRIVEN TIMELINE LINE ***
      // The line grows from scaleY=0 to 1 as user scrolls through the steps
      if (progressLineRef.current && stepsListRef.current) {
        gsap.set(progressLineRef.current, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(progressLineRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: stepsListRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        });
      }

      // Each step card slides in from right with stagger gated on scroll
      const cardEls = stepCardRefs.current.filter(Boolean);
      cardEls.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          x: 60,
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

      // Orbit diagram parallax — moves slightly upward on scroll
      if (orbitRef.current) {
        gsap.to(orbitRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      setTimeout(() => ScrollTrigger.refresh(), 200);    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      className="section-padding bg-white relative"
      aria-labelledby="how-heading"
      ref={sectionRef}
    >
      <MouseBackground variant="light" />
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Header + steps */}
          <div>
            <div ref={headingWrapRef} className="mb-12">
              <span className="badge bg-teal-50 text-teal-700 border border-teal-200 mb-4">
                The Learning Flow
              </span>
              <SplitText
                id="how-heading"
                as="h2"
                text="A loop that actually builds expertise."
                className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance"
                stagger={0.055}
                start="top 82%"
              />
              <p ref={subRef} className="mt-4 text-slate-500 text-lg leading-relaxed">
                MLera&apos;s learn-practice-build loop ensures every concept is
                reinforced before you move on. No gaps. No confusion. Just steady
                progress.
              </p>
            </div>

            {/* Steps timeline */}
            <div ref={stepsListRef} className="relative" role="list" aria-label="Learning steps">
              {/* Animated progress line behind the steps */}
              <div
                className="absolute left-7 top-0 bottom-0 w-0.5 bg-teal-100"
                aria-hidden="true"
              >
                <div
                  ref={progressLineRef}
                  className="absolute inset-0 bg-gradient-to-b from-teal-500 via-cyan-500 to-sky-500 rounded-full"
                />
              </div>

              {steps.map((step, i) => {
                const c = colorMap[step.color];
                return (
                  <div
                    key={i}
                    role="listitem"
                    ref={(el) => (stepCardRefs.current[i] = el)}
                    className="relative flex gap-6 md:gap-8 pb-12 last:pb-0"
                  >
                    {/* Step icon — layered above the line */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.gradient} shadow-lg flex items-center justify-center text-white`}
                        aria-hidden="true"
                      >
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className={`text-xs font-black tracking-widest ${c.text} uppercase`}
                          aria-label={`Step ${step.number}`}
                        >
                          Step {step.number}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">
                        {step.title}{" "}
                        <span className={c.text}>{step.subtitle}</span>
                      </h3>
                      <p className="mt-3 text-slate-600 leading-relaxed max-w-xl">{step.desc}</p>
                      <div
                        className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl ${c.light} border ${c.border} text-xs font-semibold ${c.text}`}
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                        </svg>
                        {step.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Visual loop diagram */}
          <div
            ref={orbitRef}
            className="hidden lg:flex items-center justify-center sticky top-24"
            aria-hidden="true"
          >
            <div className="relative w-80 h-80">
              {/* Outer ring */}
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-teal-200 animate-spin"
                style={{ animationDuration: "18s" }}
              />

              {/* Center circle */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 flex items-center justify-center shadow-inner">
                <div className="text-center px-4">
                  <span className="text-4xl" role="img" aria-label="Learning loop">🔄</span>
                  <p className="text-xs font-bold text-teal-700 mt-2 uppercase tracking-wide">
                    The MLera Loop
                  </p>
                </div>
              </div>

              {/* Orbit labels */}
              {[
                { label: "Learn", icon: "💡", angle: -90 },
                { label: "Practice", icon: "✏️", angle: 30 },
                { label: "Build", icon: "🚀", angle: 150 },
              ].map(({ label, icon, angle }) => {
                const rad = (angle * Math.PI) / 180;
                const r = 136;
                const cx = 160;
                const cy = 160;
                const x = cx + r * Math.cos(rad) - 28;
                const y = cy + r * Math.sin(rad) - 28;
                return (
                  <div
                    key={label}
                    className="absolute w-14 h-14 bg-white rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center justify-center gap-0.5"
                    style={{ left: x, top: y }}
                  >
                    <span className="text-lg" role="img" aria-label={label}>{icon}</span>
                    <span className="text-xs font-bold text-slate-700">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
