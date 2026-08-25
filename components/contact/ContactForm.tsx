"use client";

import { FormEvent, useState } from "react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brown/30 bg-brown/5 p-10">
        <h3 className="font-sans text-2xl font-bold text-blue">Thank you.</h3>
        <p className="mt-3 text-blue/70">
          Your message has been received. A member of our team will be in
          touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-blue/70">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-lg border border-blue/20 bg-white px-4 py-3 text-blue outline-none transition-colors focus:border-brown"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-blue/70">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-blue/20 bg-white px-4 py-3 text-blue outline-none transition-colors focus:border-brown"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-blue/70">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Tee time, membership, private event…"
          className="w-full rounded-lg border border-blue/20 bg-white px-4 py-3 text-blue outline-none transition-colors focus:border-brown"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-blue/70">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-lg border border-blue/20 bg-white px-4 py-3 text-blue outline-none transition-colors focus:border-brown"
        />
      </div>

      <MagneticButton className="inline-block">
        <button
          type="submit"
          data-cursor="hover"
          className="inline-flex items-center justify-center rounded-full border border-brown bg-brown px-8 py-4 text-sm font-medium uppercase tracking-widest text-cream transition-colors duration-300 hover:bg-brown-600"
        >
          Send Message
        </button>
      </MagneticButton>
    </form>
  );
}
