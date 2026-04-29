import Link from "next/link";
import { categories, cities } from "@/data";

const accreditations = [
  { label: "CPD Certified", sub: "Centre #MC-4821" },
  { label: "ILM Recognised", sub: "Provider" },
  { label: "CMI Approved", sub: "Centre" },
  { label: "ISO 9001:2015", sub: "Certified" },
  { label: "BAC Accredited", sub: "Institution" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white/75 mt-20">
      {/* Accreditations strip */}
      <div className="border-b border-white/10 bg-brand-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-center gap-6">
          {accreditations.map((a) => (
            <div key={a.label} className="flex flex-col items-center text-center border border-white/20 rounded-lg px-5 py-2.5 min-w-[110px]">
              <span className="text-white font-bold text-xs">{a.label}</span>
              <span className="text-white/50 text-[10px] mt-0.5">{a.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="mb-3">
              <span className="text-brand-gold font-bold text-xl">Meralco</span>
              <span className="text-white font-medium ml-1">Training</span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              World-class professional development training delivered in London, Dubai, Istanbul and across the globe since 1998.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-brand-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>15 Bishopsgate, London<br />EC2N 3AR, United Kingdom</span>
              </div>
              <a href="tel:+442071234567" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 text-brand-gold shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                +44 (0)20 7123 4567
              </a>
              <a href="mailto:info@meralcotraining.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-4 h-4 text-brand-gold shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                info@meralcotraining.com
              </a>
            </div>
            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { label: "LinkedIn", path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
              ].map((s) => (
                <a key={s.label} href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-8 h-8 rounded bg-white/10 hover:bg-brand-gold hover:text-brand-navy flex items-center justify-center transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.path}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Training */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Training</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="hover:text-white transition-colors">All Courses</Link></li>
              <li><Link href="/courses" className="hover:text-white transition-colors">Training Calendar</Link></li>
              <li><Link href="/in-house" className="hover:text-white transition-colors">In-House Training</Link></li>
              <li><Link href="/enquiry" className="hover:text-white transition-colors">Book / Enquire</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="hover:text-white transition-colors">{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Locations</h3>
            <ul className="space-y-2 text-sm">
              {cities.map((city) => (
                <li key={city.id}>
                  <Link href={`/cities/${city.slug}`} className="hover:text-white transition-colors">
                    {city.name}, {city.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About / Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">About</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Meralco</Link></li>
              <li><Link href="/about#accreditations" className="hover:text-white transition-colors">Our Accreditations</Link></li>
              <li><Link href="/about#clients" className="hover:text-white transition-colors">Our Clients</Link></li>
              <li><Link href="/about#team" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/enquiry" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-brand-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {year} Meralco Training Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
