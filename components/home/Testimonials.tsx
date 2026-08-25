import { testimonials } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import TestimonialCard from "@/components/ui/TestimonialCard";

export default function Testimonials() {
  return (
    <section className="bg-cream-300 px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Testimonials" title="Word on the Course" align="center" />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimatedReveal key={t.name} delay={i * 0.15}>
              <TestimonialCard {...t} />
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
