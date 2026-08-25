import { cn } from "@/lib/utils";
import AnimatedReveal from "./AnimatedReveal";

export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <AnimatedReveal>
          <p
            className={cn(
              "mb-4 text-xs font-semibold uppercase tracking-[0.3em]",
              light ? "text-cream/70" : "text-brown"
            )}
          >
            {eyebrow}
          </p>
        </AnimatedReveal>
      )}
      <AnimatedReveal delay={0.1}>
        <h2
          className={cn(
            "balance font-sans text-4xl font-extrabold leading-[1.05] tracking-tightest sm:text-5xl md:text-6xl",
            light ? "text-cream" : "text-blue"
          )}
        >
          {title}
        </h2>
      </AnimatedReveal>
    </div>
  );
}
