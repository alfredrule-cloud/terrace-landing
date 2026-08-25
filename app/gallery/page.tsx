import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import LightboxGallery from "@/components/gallery/LightboxGallery";
import { galleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery | Brookhaven Links",
  description:
    "Browse photography of the fairways, greens, and clubhouse at Brookhaven Links.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Every Angle of Brookhaven"
        image="https://images.unsplash.com/photo-1592932073082-93b8f95bd8f8?q=80&w=2000&auto=format&fit=crop"
      />

      <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <LightboxGallery images={galleryImages} />
        </div>
      </section>
    </>
  );
}
