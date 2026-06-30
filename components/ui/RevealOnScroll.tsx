"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealOnScrollProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  direction = "up",
  distance = 40,
  duration = 0.8,
  delay = 0,
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(ref.current, { opacity: 1, x: 0, y: 0 });
      return;
    }

    const isNarrow = window.matchMedia("(max-width: 640px)").matches;
    const resolvedDirection =
      isNarrow && (direction === "left" || direction === "right") ? "up" : direction;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (resolvedDirection === "up") fromVars.y = distance;
    else if (resolvedDirection === "down") fromVars.y = -distance;
    else if (resolvedDirection === "left") fromVars.x = distance;
    else if (resolvedDirection === "right") fromVars.x = -distance;

    const tween = gsap.fromTo(
      ref.current,
      fromVars,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [direction, distance, duration, delay]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
