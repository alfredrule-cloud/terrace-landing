import Image from "next/image";
import { galleryImages } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Gallery() {
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="bg-cream px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Gallery" title="Every Angle" />
          <AnimatedReveal delay={0.2}>
            <Button href="/gallery" variant="secondary">
              View Full Gallery
            </Button>
          </AnimatedReveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {preview.map((img, i) => (
            <AnimatedReveal
              key={img.src}
              delay={(i % 3) * 0.1}
              className={cn(img.tall && "row-span-2")}
            >
              <div
                data-cursor="hover"
                className={cn(
                  "group relative w-full overflow-hidden rounded-xl",
                  img.tall ? "h-full min-h-[420px]" : "h-56 md:h-72"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
