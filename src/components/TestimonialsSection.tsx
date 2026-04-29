"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="bg-brand-navy py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2">What Our Delegates Say</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10">Trusted by Professionals Worldwide</h2>

        <div className="bg-white/5 border border-white/10 rounded-2xl px-8 py-10 relative">
          {/* Quote mark */}
          <svg className="w-10 h-10 text-brand-gold/30 absolute top-6 left-6" fill="currentColor" viewBox="0 0 32 32">
            <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm14 0c-4.4 0-8 3.6-8 8v8h8v-8h-4c0-2.2 1.8-4 4-4V8z"/>
          </svg>

          <p className="text-white/90 text-lg leading-relaxed italic mb-8">"{t.quote}"</p>

          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy font-bold text-sm mb-2">
              {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <p className="text-white font-semibold">{t.name}</p>
            <p className="text-white/60 text-sm">{t.title}</p>
            <p className="text-brand-gold text-sm">{t.organisation}</p>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === active ? "bg-brand-gold w-6" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
