import Image from "next/image";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import Button from "@/components/ui/Button";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-blue-900 px-6 py-32 md:px-10 md:py-44">
      <div className="absolute inset-0 opacity-25">
        <Image
          src="https://images.unsplash.com/photo-1611374243147-9d1b2c4b8b9d?q=80&w=2000&auto=format&fit=crop"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <AnimatedReveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-brown-200">
            Ready When You Are
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.1}>
          <h2 className="balance font-sans text-5xl font-extrabold leading-[1.05] tracking-tightest text-cream sm:text-6xl md:text-7xl">
            Book a Tee Time
          </h2>
        </AnimatedReveal>
        <AnimatedReveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-lg text-cream/70">
            Eighteen holes, one unforgettable afternoon. Reserve your round
            at Brookhaven Links today.
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.3} className="mt-10 flex justify-center">
          <Button href="/contact" variant="primary">
            Reserve Now
          </Button>
        </AnimatedReveal>
      </div>
    </section>
  );
}
