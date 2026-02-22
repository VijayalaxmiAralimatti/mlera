"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProductShowcase() {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const subRef = useRef(null);
  const dashboardRef = useRef(null);
  const chipsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge + subtitle fade
      gsap.from([badgeRef.current, subRef.current], {
        opacity: 0,
        y: 24,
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

      // Dashboard card: scale+fade entrance
      gsap.from(dashboardRef.current, {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 0.8,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: dashboardRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Scroll-driven parallax — dashboard floats upward as you scroll past
      gsap.to(dashboardRef.current, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Feature chips stagger in
      const chips = chipsRef.current.filter(Boolean);
      if (chips.length) {
        gsap.from(chips, {
          opacity: 0,
          y: 20,
          scale: 0.9,
          duration: 0.45,
          stagger: 0.08,
          immediateRender: false,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: chips[0],
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      }

      setTimeout(() => ScrollTrigger.refresh(), 200);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="showcase"
      className="section-padding bg-slate-50 relative"
      aria-labelledby="showcase-heading"
      ref={sectionRef}
    >
      <MouseBackground variant="soft" />
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            ref={badgeRef}
            className="badge bg-teal-50 text-teal-700 border border-teal-200 mb-4"
          >
            Product Preview
          </span>
          <SplitText
            id="showcase-heading"
            as="h2"
            text="A dashboard that keeps you on track."
            className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance"
            stagger={0.055}
            start="top 82%"
          />
          <p ref={subRef} className="mt-4 text-slate-500 text-lg leading-relaxed">
            MLera&apos;s learning interface is clean, focused, and distraction-free
            — designed to keep your attention on the concept, not the chrome.
          </p>
        </div>

        {/* Dashboard mock */}
        <div ref={dashboardRef} className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl shadow-teal-100/60 border border-slate-100 overflow-hidden">
            {/* Browser chrome */}
            <div className="bg-slate-50 border-b border-slate-100 px-5 py-3.5 flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-red-300" />
                <span className="w-3 h-3 rounded-full bg-yellow-300" />
                <span className="w-3 h-3 rounded-full bg-green-300" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-slate-400 border border-slate-200 max-w-xs mx-auto text-center">
                  app.mlera.io/paths/supervised-learning
                </div>
              </div>
            </div>

            {/* App layout */}
            <div className="flex min-h-[500px]" aria-label="MLera dashboard preview">
              {/* Sidebar */}
              <aside className="w-56 border-r border-slate-100 bg-slate-50/50 p-4 hidden md:block" aria-label="Learning path navigation">
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center">
                      <span className="text-white font-black text-xs">M</span>
                    </div>
                    <span className="font-bold text-slate-800 text-sm">MLera</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 px-2">
                    My Paths
                  </p>
                  {[
                    { name: "ML Foundations", done: true },
                    { name: "Supervised Learning", active: true },
                    { name: "Unsupervised Learning", locked: true },
                    { name: "Neural Networks", locked: true },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs mb-1 ${
                        item.active
                          ? "bg-teal-600 text-white font-semibold"
                          : item.done
                          ? "text-slate-500"
                          : "text-slate-400"
                      }`}
                    >
                      <span className="text-base" aria-hidden="true">
                        {item.done ? "✅" : item.active ? "📖" : "🔒"}
                      </span>
                      {item.name}
                    </div>
                  ))}
                </div>
              </aside>

              {/* Main content */}
              <main className="flex-1 p-6 md:p-8">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
                  <span>Supervised Learning</span>
                  <span aria-hidden="true">›</span>
                  <span className="text-teal-600 font-semibold">Lesson 4: Gradient Descent</span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Gradient Descent — Intuition First
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Understand how models learn to minimize error — step by step, visually.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
                    <p className="text-xs font-semibold text-teal-600 mb-1.5 uppercase tracking-wide">Core Idea</p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Gradient descent is how a model adjusts its weights to reduce prediction error.
                      Think of it as rolling a ball downhill to find the lowest point —{" "}
                      <span className="bg-teal-200 text-teal-800 px-1.5 py-0.5 rounded font-semibold cursor-help border-b border-dashed border-teal-400">
                        loss function
                      </span>{" "}
                      is the hill.
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-slate-50 to-teal-50/40 border border-slate-100 rounded-2xl p-4 flex items-center justify-center min-h-[120px]">
                    <div className="text-center text-slate-400">
                      <svg className="w-10 h-10 mx-auto mb-2 text-teal-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                      </svg>
                      <p className="text-xs font-medium text-slate-400">Interactive Loss Curve Visualization</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors">
                    ← Previous: Loss Functions
                  </button>
                  <button className="btn-primary text-xs px-4 py-2">Mark Complete &amp; Continue →</button>
                </div>
              </main>

              {/* Right panel: Lexicon */}
              <aside className="w-48 border-l border-slate-100 p-4 hidden lg:block" aria-label="ML Lexicon">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                  📖 Quick Lexicon
                </p>
                <div className="space-y-3">
                  {[
                    { term: "Gradient", def: "Direction of steepest ascent in the loss surface." },
                    { term: "Learning Rate", def: "Controls how big each update step is." },
                    { term: "Loss Function", def: "Measures how wrong the model's prediction is." },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
                      <p className="text-xs font-bold text-teal-700 mb-1">{item.term}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.def}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Feature chips stagger in */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: "📖", label: "In-context Lexicon hover cards" },
            { icon: "✅", label: "Progress auto-saved" },
            { icon: "🔒", label: "Sequential path unlocking" },
            { icon: "🎯", label: "Focused, distraction-free UI" },
          ].map((chip, i) => (
            <span
              key={i}
              ref={(el) => (chipsRef.current[i] = el)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 text-xs font-medium text-slate-600 shadow-sm"
            >
              <span role="img" aria-label={chip.label}>{chip.icon}</span>
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
