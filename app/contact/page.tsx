import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import ContactForm from "@/components/contact/ContactForm";
import { club } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | Brookhaven Links",
  description:
    "Get in touch with Brookhaven Links to book a tee time, ask about membership, or plan a private event.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk Golf"
        description="Reach out to book a tee time, inquire about membership, or plan a private event."
        image="https://images.unsplash.com/photo-1620049267528-2bee6bb9f31b?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 md:grid-cols-2">
          <AnimatedReveal>
            <ContactForm />
          </AnimatedReveal>

          <AnimatedReveal delay={0.15}>
            <div className="space-y-10">
              <div
                aria-label="Map placeholder"
                className="flex h-64 items-center justify-center rounded-2xl border border-blue/10 bg-blue-100"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue/50">
                  Map
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown">
                  Address
                </p>
                <p className="mt-3 text-lg text-blue">{club.address}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown">
                  Reach Us
                </p>
                <p className="mt-3 text-lg text-blue">{club.phone}</p>
                <p className="text-lg text-blue">{club.email}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown">
                  Hours
                </p>
                <ul className="mt-3 space-y-2">
                  {club.hours.map((h) => (
                    <li
                      key={h.label}
                      className="flex justify-between gap-4 text-blue/80"
                    >
                      <span>{h.label}</span>
                      <span>{h.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </section>
    </>
  );
}
