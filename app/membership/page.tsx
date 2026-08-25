import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import MembershipCard from "@/components/ui/MembershipCard";
import { membershipTiers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Membership | Brookhaven Links",
  description:
    "Explore membership tiers at Brookhaven Links, from weekday Fairway access to the full-family Legacy tier.",
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Join the Club"
        description="Three tiers, one standard of excellence. Find the membership that fits how you play."
        image="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Tiers"
            title="Choose Your Membership"
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {membershipTiers.map((tier, i) => (
              <AnimatedReveal key={tier.name} delay={i * 0.12}>
                <MembershipCard {...tier} />
              </AnimatedReveal>
            ))}
          </div>

          <AnimatedReveal delay={0.3}>
            <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-blue/60">
              All memberships include a one-time initiation fee. Reach out to
              our membership office for current availability and a private
              tour of the grounds.
            </p>
          </AnimatedReveal>
        </div>
      </section>
    </>
  );
}
