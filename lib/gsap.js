"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once — safe to call multiple times
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger };

/** scrubReveal — fade+translateY driven by scroll scrub */
export function scrubReveal(target, trigger, options = {}) {
  const { start = "top 85%", delay = 0, y = 40, duration = 0.8 } = options;
  return gsap.from(target, {
    opacity: 0,
    y,
    duration,
    delay,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start,
      toggleActions: "play none none none",
    },
  });
}

/** staggerReveal — stagger children from bottom */
export function staggerReveal(targets, trigger, options = {}) {
  const { start = "top 85%", stagger = 0.1, y = 50, duration = 0.7 } = options;
  return gsap.from(targets, {
    opacity: 0,
    y,
    duration,
    stagger,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start,
      toggleActions: "play none none none",
    },
  });
}

/** countUp — animates a number from 0 to value */
export function countUp(el, to, options = {}) {
  const { duration = 1.5, delay = 0, prefix = "", suffix = "" } = options;
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: to,
    duration,
    delay,
    ease: "power2.out",
    onUpdate() {
      if (el) el.textContent = prefix + Math.round(obj.val) + suffix;
    },
    scrollTrigger: options.scrollTrigger,
  });
}
