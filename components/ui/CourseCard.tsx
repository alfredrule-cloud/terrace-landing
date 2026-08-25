import Image from "next/image";

export default function CourseCard({
  number,
  name,
  par,
  yardage,
  description,
  image,
}: {
  number: number;
  name: string;
  par: number;
  yardage: number;
  description: string;
  image: string;
}) {
  return (
    <div
      data-cursor="hover"
      className="group relative h-[70vh] w-[85vw] flex-shrink-0 overflow-hidden rounded-2xl sm:w-[60vw] md:w-[45vw] lg:w-[38vw]"
    >
      <Image
        src={image}
        alt={`Hole ${number} — ${name}`}
        fill
        sizes="(max-width: 768px) 85vw, 45vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-8">
        <span className="font-sans text-6xl font-extrabold text-cream/40">
          {String(number).padStart(2, "0")}
        </span>
        <h3 className="mt-2 font-sans text-3xl font-bold text-cream">{name}</h3>
        <div className="mt-3 flex gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-brown-200">
          <span>Par {par}</span>
          <span>{yardage} yds</span>
        </div>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">
          {description}
        </p>
      </div>
    </div>
  );
}
