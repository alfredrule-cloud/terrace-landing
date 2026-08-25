import AnimatedReveal from "@/components/ui/AnimatedReveal";

export default function Intro() {
  return (
    <section className="bg-cream px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-5xl">
        <AnimatedReveal>
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-brown">
            The Club
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.1}>
          <p className="balance font-sans text-3xl font-medium leading-[1.3] tracking-tight text-blue sm:text-4xl md:text-5xl">
            For over sixty years, Brookhaven has been more than a golf
            course — it&rsquo;s{" "}
            <span className="font-extrabold text-brown">a standard.</span>{" "}
            Eighteen holes shaped by the land itself, a clubhouse built for
            slow afternoons, and a membership that treats the game as a
            craft worth mastering.
          </p>
        </AnimatedReveal>
      </div>
    </section>
  );
}
