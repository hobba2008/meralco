import Link from "next/link";
import { categories, cities } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white/80 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="text-white font-bold text-lg mb-3">
              <span className="text-brand-gold">Meralco</span> Training
            </p>
            <p className="text-sm leading-relaxed">
              World-class professional development and management training delivered globally.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Training Locations</h3>
            <ul className="space-y-1 text-sm">
              {cities.map((city) => (
                <li key={city.id}>
                  <Link href={`/cities/${city.slug}`} className="hover:text-white transition-colors">
                    {city.name}, {city.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Course Categories</h3>
            <ul className="space-y-1 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">All Courses</Link>
              </li>
              <li>
                <Link href="/enquiry" className="hover:text-white transition-colors">Enquire / Book</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-center">
          © {new Date().getFullYear()} Meralco Training Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
