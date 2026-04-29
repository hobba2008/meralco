"use client";

import Link from "next/link";
import { useState } from "react";
import { cities, categories } from "@/data";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top utility bar */}
      <div className="bg-brand-navy-dark text-white/70 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <a href="tel:+442071234567" className="hover:text-white transition-colors flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
              +44 (0)20 7123 4567
            </a>
            <a href="mailto:info@meralcotraining.com" className="hover:text-white transition-colors hidden sm:flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
              info@meralcotraining.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <Link href="/enquiry" className="bg-brand-gold text-brand-navy font-semibold px-3 py-1 rounded text-xs hover:bg-yellow-400 transition-colors">
              Enquire Now
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <span className="text-brand-gold font-bold text-2xl tracking-tight">Meralco</span>
              <span className="text-white/80 font-medium text-sm hidden sm:inline">Training</span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium h-full">
              {/* Courses mega-menu */}
              <div
                className="relative h-full flex items-center"
                onMouseEnter={() => setCoursesOpen(true)}
                onMouseLeave={() => setCoursesOpen(false)}
              >
                <button className="px-4 h-full flex items-center gap-1 hover:bg-white/10 transition-colors">
                  Courses
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </button>
                {coursesOpen && (
                  <div className="absolute top-full left-0 bg-white text-gray-800 shadow-2xl rounded-b-xl w-[680px] z-50 p-6">
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/categories/${cat.slug}`}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-brand-light transition-colors group"
                        >
                          <span className="text-2xl mt-0.5">{cat.icon}</span>
                          <div>
                            <p className="font-semibold text-brand-navy group-hover:text-brand-blue text-sm">{cat.name}</p>
                            <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{cat.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="border-t mt-4 pt-3 flex gap-4">
                      <Link href="/courses" className="text-sm text-brand-blue font-semibold hover:underline">
                        View All Courses →
                      </Link>
                      <Link href="/courses" className="text-sm text-gray-500 hover:text-brand-blue">
                        Training Calendar
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Cities dropdown */}
              <div className="relative h-full flex items-center group">
                <button className="px-4 h-full flex items-center gap-1 hover:bg-white/10 transition-colors">
                  Locations
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div className="absolute top-full left-0 hidden group-hover:block bg-white text-gray-800 rounded-b-xl shadow-2xl min-w-[200px] z-50 py-2">
                  {cities.map((city) => (
                    <Link
                      key={city.id}
                      href={`/cities/${city.slug}`}
                      className="flex items-center gap-2 px-5 py-2.5 hover:bg-brand-light text-sm font-medium text-brand-navy"
                    >
                      <svg className="w-4 h-4 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/in-house" className="px-4 h-full flex items-center hover:bg-white/10 transition-colors">
                In-House Training
              </Link>
              <Link href="/about" className="px-4 h-full flex items-center hover:bg-white/10 transition-colors">
                About Us
              </Link>
              <Link href="/enquiry" className="ml-2 bg-brand-gold text-brand-navy font-bold px-5 py-2 rounded hover:bg-yellow-400 transition-colors text-sm">
                Book a Course
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 rounded hover:bg-white/10"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-brand-navy border-t border-white/10 text-white">
          <div className="max-w-7xl mx-auto px-4 pb-4 pt-2 space-y-1">
            <p className="text-xs text-white/40 uppercase tracking-wider pt-2 pb-1">Courses by Category</p>
            {categories.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`} className="flex items-center gap-2 px-2 py-2 rounded hover:bg-white/10 text-sm" onClick={() => setMobileOpen(false)}>
                <span>{cat.icon}</span>{cat.name}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-2 mt-2 space-y-1">
              <p className="text-xs text-white/40 uppercase tracking-wider pb-1">Locations</p>
              {cities.map((city) => (
                <Link key={city.id} href={`/cities/${city.slug}`} className="block px-2 py-2 rounded hover:bg-white/10 text-sm" onClick={() => setMobileOpen(false)}>
                  {city.name}
                </Link>
              ))}
            </div>
            <div className="border-t border-white/10 pt-2 mt-2 space-y-1">
              <Link href="/in-house" className="block px-2 py-2 rounded hover:bg-white/10 text-sm" onClick={() => setMobileOpen(false)}>In-House Training</Link>
              <Link href="/about" className="block px-2 py-2 rounded hover:bg-white/10 text-sm" onClick={() => setMobileOpen(false)}>About Us</Link>
              <Link href="/enquiry" className="block mt-2 bg-brand-gold text-brand-navy font-bold px-4 py-2.5 rounded text-sm text-center" onClick={() => setMobileOpen(false)}>Book a Course</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
