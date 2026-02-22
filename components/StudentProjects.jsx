"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    emoji: "📊",
    title: "House Price Predictor",
    learner: "Riya M. — CS Final Year, Pune",
    path: "Supervised Learning Path",
    outcome:
      "Built a regression model that predicts house prices with 87% accuracy using gradient descent from scratch — no sklearn.",
    tags: ["Linear Regression", "NumPy", "Data Cleaning"],
    color: "indigo",
  },
  {
    emoji: "🌸",
    title: "Flower Species Classifier",
    learner: "Arjun K. — ECE Student, Bangalore",
    path: "Classification & Decision Trees",
    outcome:
      "Trained a KNN classifier on the Iris dataset and built an interactive web form to classify flower species in real-time.",
    tags: ["KNN", "Scikit-learn", "Flask"],
    color: "violet",
  },
  {
    emoji: "💬",
    title: "Spam or Not? Detector",
    learner: "Sneha T. — Career Switcher, Hyderabad",
    path: "NLP Fundamentals Path",
    outcome:
      "Landed her first ML freelance gig after showcasing this Naive Bayes email spam classifier built end-to-end on MLera.",
    tags: ["NLP", "Naive Bayes", "TF-IDF"],
    color: "blue",
  },
];

const colorMap = {
  indigo: {
    bg: "bg-teal-50",
    text: "text-teal-600",
    badge: "bg-teal-100 text-teal-700 border-teal-200",
    border: "hover:border-teal-200",
    icon: "bg-teal-100",
  },
  violet: {
    bg: "bg-sky-50",
    text: "text-sky-600",
    badge: "bg-sky-100 text-sky-700 border-sky-200",
    border: "hover:border-sky-200",
    icon: "bg-sky-100",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    border: "hover:border-blue-200",
    icon: "bg-blue-100",
  },
};

export default function StudentProjects() {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const subRef = useRef(null);
  const cardsRef = useRef([]);
  const statsBarRef = useRef(null);
  const statNumRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge + subtitle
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

      // Project cards cascade in
      const cardEls = cardsRef.current.filter(Boolean);
      if (cardEls.length) {
        gsap.from(cardEls, {
          opacity: 0,
          y: 70,
          duration: 0.7,
          stagger: 0.14,
          immediateRender: false,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardEls[0],
            start: "top bottom",
            toggleActions: "play none none none",
          },
        });
      }

      // Stats bar slide up
      gsap.from(statsBarRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.65,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsBarRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // countUp for stats
      const statRaw = [93, 3.2, 78];
      const statSuffixes = ["%", "×", "%"];
      const statNumEls = statNumRefs.current.filter(Boolean);
      statNumEls.forEach((el, i) => {
        const toVal = statRaw[i];
        const isFloat = !Number.isInteger(toVal);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: toVal,
          duration: 1.5,
          ease: "power2.out",
          onUpdate() {
            el.textContent = isFloat
              ? obj.v.toFixed(1) + statSuffixes[i]
              : Math.round(obj.v) + statSuffixes[i];
          },
          scrollTrigger: {
            trigger: statsBarRef.current,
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
      id="projects"
      className="section-padding bg-white relative"
      aria-labelledby="projects-heading"
      ref={sectionRef}
    >
      <MouseBackground variant="light" />
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            ref={badgeRef}
            className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4"
          >
            Student Projects
          </span>
          <SplitText
            id="projects-heading"
            as="h2"
            text="Real people. Real projects built."
            className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-balance"
            stagger={0.055}
            start="top 82%"
          />
          <p ref={subRef} className="mt-4 text-slate-500 text-lg leading-relaxed">
            MLera learners don&apos;t just complete courses — they{" "}
            <strong className="text-slate-700">ship working ML projects</strong>{" "}
            they can show off. Here&apos;s what early learners built.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const c = colorMap[project.color];
            return (
              <article
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`card flex flex-col gap-4 border border-slate-100 ${c.border} transition-all duration-300 cursor-default hover:-translate-y-1.5 hover:shadow-md`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${c.icon} flex items-center justify-center text-2xl flex-shrink-0`}>
                    <span role="img" aria-label={project.title}>{project.emoji}</span>
                  </div>
                  <span className={`badge border ${c.badge} text-xs`}>{project.path}</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">{project.title}</h3>
                  <p className={`text-xs font-semibold ${c.text}`}>{project.learner}</p>
                </div>
                <blockquote className="flex-1">
                  <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{project.outcome}&rdquo;</p>
                </blockquote>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-50">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-full text-xs font-medium text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Social proof bar with animated counters */}
        <div
          ref={statsBarRef}
          className="mt-14 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl border border-teal-100 p-6 flex flex-wrap items-center justify-center gap-8 md:gap-12 text-center"
          aria-label="Platform statistics"
        >
          {[
            { label: "complete their first path" },
            { label: "faster than self-directed study" },
            { label: "build a project they keep" },
          ].map((stat, i) => (
            <div key={i}>
              <p
                ref={(el) => (statNumRefs.current[i] = el)}
                className="text-2xl font-black gradient-text"
              >
                0
              </p>
              <p className="text-xs text-slate-500 font-medium mt-0.5 max-w-[120px] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

