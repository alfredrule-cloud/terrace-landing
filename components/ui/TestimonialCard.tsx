export default function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-3xl border border-blue/10 bg-white p-10">
      <blockquote className="font-sans text-xl font-medium leading-relaxed text-blue balance">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-8 border-t border-blue/10 pt-6">
        <p className="font-semibold text-blue">{name}</p>
        <p className="text-sm text-blue/60">{role}</p>
      </figcaption>
    </figure>
  );
}
