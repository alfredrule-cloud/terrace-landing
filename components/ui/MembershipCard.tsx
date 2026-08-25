import { cn } from "@/lib/utils";
import Button from "./Button";

export default function MembershipCard({
  name,
  price,
  period,
  description,
  features,
  featured = false,
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-3xl border p-10 transition-transform duration-500 hover:-translate-y-2",
        featured
          ? "border-brown bg-brown text-cream shadow-2xl shadow-brown-900/20 md:scale-105"
          : "border-blue/15 bg-white text-blue"
      )}
    >
      {featured && (
        <span className="mb-4 inline-block w-fit rounded-full bg-cream px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brown">
          Most Popular
        </span>
      )}
      <h3 className="font-sans text-2xl font-bold">{name}</h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          featured ? "text-cream/80" : "text-blue/70"
        )}
      >
        {description}
      </p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-sans text-5xl font-extrabold tracking-tightest">
          {price}
        </span>
        <span
          className={cn("text-sm", featured ? "text-cream/70" : "text-blue/60")}
        >
          {period}
        </span>
      </div>
      <ul className="mt-8 flex-1 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <span
              className={cn(
                "mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                featured ? "bg-cream" : "bg-brown"
              )}
            />
            <span className={featured ? "text-cream/90" : "text-blue/80"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <Button
        href="/contact"
        variant={featured ? "ghost" : "secondary"}
        className="mt-10 w-full"
      >
        Inquire
      </Button>
    </div>
  );
}
