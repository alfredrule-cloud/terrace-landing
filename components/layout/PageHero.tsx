import Image from "next/image";
import AnimatedReveal from "@/components/ui/AnimatedReveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden bg-blue-900">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/50 to-blue-900/30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-10">
        <AnimatedReveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-brown-200">
            {eyebrow}
          </p>
        </AnimatedReveal>
        <AnimatedReveal delay={0.1}>
          <h1 className="balance font-sans text-5xl font-extrabold leading-[1.02] tracking-tightest text-cream sm:text-6xl md:text-7xl">
            {title}
          </h1>
        </AnimatedReveal>
        {description && (
          <AnimatedReveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-cream/80">{description}</p>
          </AnimatedReveal>
        )}
      </div>
    </section>
  );
}
