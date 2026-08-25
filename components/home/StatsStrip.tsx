import { stats } from "@/lib/data";
import StatCounter from "@/components/ui/StatCounter";
import AnimatedReveal from "@/components/ui/AnimatedReveal";

export default function StatsStrip() {
  return (
    <section className="bg-blue px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 md:grid-cols-4">
        {stats.map((stat, i) => (
          <AnimatedReveal key={stat.label} delay={i * 0.1}>
            <StatCounter
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              plain={stat.format === "plain"}
            />
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
