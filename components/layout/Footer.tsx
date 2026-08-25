import Link from "next/link";
import { club, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-blue-900 px-6 pb-10 pt-20 text-cream md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-cream/10 pb-16 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-[0.2em]">
              {club.name}
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              A championship 18-hole course set among century oaks, hosting
              golfers of distinction since {club.founded}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-200">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-200">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li>{club.address}</li>
              <li>{club.phone}</li>
              <li>{club.email}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-200">
              Hours
            </p>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {club.hours.map((h) => (
                <li key={h.label} className="flex justify-between gap-4">
                  <span>{h.label}</span>
                  <span>{h.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {club.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream">
              Instagram
            </a>
            <a href="#" className="hover:text-cream">
              Facebook
            </a>
            <a href="#" className="hover:text-cream">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
