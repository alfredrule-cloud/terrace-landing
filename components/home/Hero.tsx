"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/ui/Button";

const headlineWords = ["Golf,", "Elevated", "to", "Art."];

// Word-by-word stagger reveal for the display headline.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const word = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: hero image drifts slower than scroll, headline fades earlier.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] items-end overflow-hidden bg-blue-900"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -top-24">
        <Image
          src="https://images.unsplash.com/photo-1587174786622-969b3fd1c1e5?q=80&w=2400&auto=format&fit=crop"
          alt="Sunrise over the Brookhaven Links fairway"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-blue-900/60" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-brown-200"
        >
          Brookhaven Links &middot; Est. 1962
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-sans text-[13vw] font-extrabold uppercase leading-[0.92] tracking-tightest text-cream sm:text-[9vw] md:text-[7.5vw]"
        >
          {headlineWords.map((w, i) => (
            <span key={i} className="mr-4 inline-block overflow-hidden align-top last:mr-0">
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-lg leading-relaxed text-cream/80">
            Eighteen championship holes carved through century oaks — a
            course built for those who play the long game.
          </p>
          <Button href="/contact" variant="ghost">
            Book a Tee Time
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="h-10 w-px animate-pulse bg-cream/40" />
      </motion.div>
    </section>
  );
}
