import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import MagneticButton from "./MagneticButton";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  magnetic?: boolean;
};

const variants = {
  primary:
    "bg-brown text-cream hover:bg-brown-600 border border-brown",
  secondary:
    "bg-transparent text-blue border border-blue hover:bg-blue hover:text-cream",
  ghost:
    "bg-transparent text-cream border border-cream/60 hover:bg-cream hover:text-blue",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  magnetic = true,
}: ButtonProps) {
  const link = (
    <Link
      href={href}
      data-cursor="hover"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-widest transition-colors duration-300",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );

  if (!magnetic) return link;

  return <MagneticButton className="inline-block">{link}</MagneticButton>;
}
