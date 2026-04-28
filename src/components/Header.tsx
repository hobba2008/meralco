"use client";

import Link from "next/link";
import { useState } from "react";
import { cities } from "@/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-brand-navy text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-brand-gold">Meralco</span> Training
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/courses" className="hover:text-brand-gold transition-colors">
              Courses
            </Link>
            <div className="relative group">
              <button className="hover:text-brand-gold transition-colors">Cities ▾</button>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white text-gray-800 rounded shadow-lg min-w-[160px] z-50 py-1">
                {cities.map((city) => (
                  <Link
                    key={city.id}
                    href={`/cities/${city.slug}`}
                    className="block px-4 py-2 hover:bg-brand-light text-sm"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/enquiry" className="hover:text-brand-gold transition-colors">
              Enquire
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 bg-white mb-1" />
            <span className="block w-5 h-0.5 bg-white mb-1" />
            <span className="block w-5 h-0.5 bg-white" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-brand-navy border-t border-white/10 px-4 pb-4">
          <Link href="/courses" className="block py-2 hover:text-brand-gold" onClick={() => setMenuOpen(false)}>
            Courses
          </Link>
          {cities.map((city) => (
            <Link
              key={city.id}
              href={`/cities/${city.slug}`}
              className="block py-2 pl-4 text-sm hover:text-brand-gold"
              onClick={() => setMenuOpen(false)}
            >
              {city.name}
            </Link>
          ))}
          <Link href="/enquiry" className="block py-2 hover:text-brand-gold" onClick={() => setMenuOpen(false)}>
            Enquire
          </Link>
        </div>
      )}
    </header>
  );
}
