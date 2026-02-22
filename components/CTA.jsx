"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/ui/SplitText";
import { MouseBackground } from "@/components/ui/mouse-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CTA() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const badgeRef = useRef(null);
  const subRef = useRef(null);
  const btnsRef = useRef(null);
  const noteRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Whole card scales in
      gsap.from(wrapperRef.current, {
        opacity: 0,
        scale: 0.96,
        y: 40,
        duration: 0.75,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Badge fade
      gsap.from(badgeRef.current, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        delay: 0.15,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Sub paragraph + buttons stagger
      gsap.from([subRef.current, btnsRef.current, noteRef.current], {
        opacity: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.12,
        delay: 0.35,
        immediateRender: false,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      });

      // Background blobs parallax on scroll
      gsap.to(blob1Ref.current, {
        x: -30,
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
      gsap.to(blob2Ref.current, {
        x: 30,
        y: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });

      setTimeout(() => ScrollTrigger.refresh(), 200);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cta"
      className="section-padding relative"
      aria-labelledby="cta-heading"
      ref={sectionRef}
    >
      <div className="section-container relative z-10">
        <div
          ref={wrapperRef}
          className="relative overflow-hidden rounded-3xl bg-cta-gradient text-white px-8 py-16 md:py-20 text-center"
        >
          {/* Mouse-reactive dark background */}
          <MouseBackground variant="dark" />
          {/* Background decoration */}
          <div className="absolute inset-0" aria-hidden="true">
            <div
              ref={blob1Ref}
              className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"
            />
            <div
              ref={blob2Ref}
              className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl"
            />
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <span
              ref={badgeRef}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-white/20 text-white border border-white/30 mb-6"
            >
              🎉 Early Access is Open
            </span>

            <SplitText
              id="cta-heading"
              as="h2"
              text="Start your ML journey the right way."
              className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-balance mb-5"
              stagger={0.055}
              y={40}
              start="top 82%"
            />

            <p
              ref={subRef}
              className="text-cyan-100 text-lg leading-relaxed mb-9 text-balance"
            >
              Join hundreds of early learners who are building real ML skills
              through guided paths, interactive practice, and projects they
              actually ship. Free during early access.
            </p>

            <div
              ref={btnsRef}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-teal-700 font-bold text-base shadow-lg hover:bg-teal-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-600"
              >
                Get Free Early Access
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Demo
              </a>
            </div>

            <p
              ref={noteRef}
              className="mt-5 text-sm text-cyan-200"
            >
              ✓ No credit card &nbsp;·&nbsp; ✓ No prerequisites &nbsp;·&nbsp; ✓ Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
