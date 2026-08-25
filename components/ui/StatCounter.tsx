"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

/**
 * Animates a number counting up from 0 to `value` once it scrolls into
 * view, using a spring for a natural ease-out rather than a linear tween.
 */
export default function StatCounter({
  value,
  suffix = "",
  label,
  plain = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  plain?: boolean;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const shouldReduceMotion = useReducedMotion();
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 30, stiffness: 60 });

  useEffect(() => {
    if (isInView) {
      motionVal.set(shouldReduceMotion ? value : value);
    }
  }, [isInView, motionVal, value, shouldReduceMotion]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (!ref.current) return;
      const rounded = plain ? Math.round(latest) : Math.floor(latest);
      ref.current.textContent = `${rounded.toLocaleString()}${suffix}`;
    });
    return unsubscribe;
  }, [spring, suffix, plain]);

  return (
    <div className="text-center">
      <p
        ref={ref}
        className="font-sans text-5xl font-extrabold tracking-tightest text-cream sm:text-6xl md:text-7xl"
      >
        0{suffix}
      </p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-cream/70">
        {label}
      </p>
    </div>
  );
}
