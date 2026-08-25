"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { holes } from "@/lib/data";
import CourseCard from "@/components/ui/CourseCard";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Pinned horizontal-scroll showcase: the outer section is tall (300vh) so
 * there's vertical scroll distance to consume, the inner track is sticky
 * to the viewport, and its horizontal translateX is driven by vertical
 * scroll progress — turning a normal page scroll into a horizontal pan.
 */
export default function CourseShowcase() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-72%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-blue-900">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
        <div className="mx-auto mb-12 w-full max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="The Course"
            title="Signature Holes"
            light
          />
        </div>
        <motion.div style={{ x }} className="flex gap-6 px-6 md:px-10">
          {holes.map((hole) => (
            <CourseCard key={hole.number} {...hole} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
