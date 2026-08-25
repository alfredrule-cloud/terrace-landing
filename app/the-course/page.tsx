import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import StatCounter from "@/components/ui/StatCounter";
import { club, holes, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Course | Brookhaven Links",
  description:
    "Explore the hole-by-hole layout of Brookhaven Links, a championship 18-hole, par 72 golf course established in 1962.",
};

export default function CoursePage() {
  return (
    <>
      <PageHero
        eyebrow="The Course"
        title="Eighteen Holes, One Legacy"
        description={`A championship par ${club.par} routing across ${stats[3].value.toLocaleString()} yards of century oaks and rolling fairways.`}
        image="https://images.unsplash.com/photo-1592919505780-303950717480?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-blue px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 md:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              plain={stat.format === "plain"}
            />
          ))}
        </div>
      </section>

      <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Signature Holes" title="Course Highlights" />

          <div className="mt-16 space-y-24">
            {holes.map((hole, i) => (
              <AnimatedReveal key={hole.number}>
                <div
                  className={`flex flex-col items-center gap-10 md:gap-16 ${
                    i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="relative h-80 w-full flex-1 overflow-hidden rounded-2xl md:h-[26rem]">
                    <Image
                      src={hole.image}
                      alt={`Hole ${hole.number} — ${hole.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="font-sans text-7xl font-extrabold text-brown/20">
                      {String(hole.number).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-sans text-3xl font-bold text-blue sm:text-4xl">
                      {hole.name}
                    </h3>
                    <div className="mt-4 flex gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-brown">
                      <span>Par {hole.par}</span>
                      <span>{hole.yardage} yds</span>
                    </div>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-blue/70">
                      {hole.description}
                    </p>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
