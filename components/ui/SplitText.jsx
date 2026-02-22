"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * SplitText — animates each word in `text` on scroll.
 * Words slide up from a clipping mask (theatrical line-reveal).
 *
 * Props:
 *   text        {string}  — text to split
 *   as          {string}  — element tag (default: "h2")
 *   className   {string}  — class on the wrapper element
 *   stagger     {number}  — seconds between each word (default 0.055)
 *   y           {number}  — initial y offset in px (default 36)
 *   delay       {number}  — initial delay in seconds (default 0)
 *   start       {string}  — ScrollTrigger start (default "top 80%")
 *   id          {string}  — optional id on the element
 */
export default function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  stagger = 0.055,
  y = 36,
  delay = 0,
  start = "top 80%",
  id,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll(".st-word");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: "play none none none",
      },
    });

    tl.from(words, {
      opacity: 0,
      y,
      duration: 0.65,
      stagger,
      delay,
      ease: "power3.out",
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === ref.current) t.kill();
      });
    };
  }, [text, stagger, y, delay, start]);

  const wordSpans = text.split(" ").map((word, i) => (
    <span key={i} className="inline-block overflow-hidden leading-[1.15]">
      <span className="st-word inline-block">{word}&nbsp;</span>
    </span>
  ));

  return (
    <Tag ref={ref} className={className} id={id}>
      {wordSpans}
    </Tag>
  );
}
