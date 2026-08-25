import Image from "next/image";
import { experiences } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import Button from "@/components/ui/Button";

export default function MembershipTeaser() {
  return (
    <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Membership" title="Beyond the Round" />
          <AnimatedReveal delay={0.2}>
            <Button href="/membership" variant="secondary">
              View Membership
            </Button>
          </AnimatedReveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {experiences.map((exp, i) => (
            <AnimatedReveal key={exp.title} delay={i * 0.15}>
              <div data-cursor="hover" className="group">
                <div className="relative h-80 overflow-hidden rounded-2xl">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-6 font-sans text-xl font-bold text-blue">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue/70">
                  {exp.description}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
