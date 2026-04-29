import Link from "next/link";
import type { Metadata } from "next";
import { categories, cities, courses, courseRuns, enrichRun } from "@/data";
import CourseSummaryCard from "@/components/CourseSummaryCard";
import StatsBar from "@/components/StatsBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import ClientLogosStrip from "@/components/ClientLogosStrip";
import InhouseCTA from "@/components/InhouseCTA";
import NewsletterSignup from "@/components/NewsletterSignup";

export const metadata: Metadata = {
  title: "Meralco Training | Professional Development Courses in London, Dubai & Istanbul",
  description:
    "World-class management and professional development training courses in London, Dubai and Istanbul. Internationally accredited, expert-led open courses and in-house programmes.",
};

export default function HomePage() {
  const featuredCourses = courses
    .filter((c) => c.featured)
    .map((c) => {
      const category = categories.find((cat) => cat.id === c.categoryId)!;
      const runs = courseRuns
        .filter((r) => r.courseId === c.id)
        .map(enrichRun)
        .sort((a, b) => a.startDate.localeCompare(b.startDate));
      return { ...c, category, runs };
    });

  const today = new Date().toISOString().slice(0, 10);

  const upcomingRuns = courseRuns
    .filter((r) => r.status !== "Cancelled" && r.startDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 8)
    .map(enrichRun);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative bg-brand-navy overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d1e33 0%, #1a2e4a 50%, #0f3460 100%)",
        }}
      >
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-blue/10"/>
          <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-brand-gold/5"/>
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02]"/>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"/>
              <span className="text-brand-gold text-xs font-semibold uppercase tracking-wider">Now Enrolling — 2026 Programmes</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Develop Leaders.<br />
              <span className="text-brand-gold">Drive Performance.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-xl leading-relaxed">
              Internationally accredited management and professional development training, delivered by expert practitioners in London, Dubai and Istanbul.
            </p>

            {/* Search bar */}
            <form action="/courses" method="get" className="flex gap-0 mb-8 max-w-xl">
              <input
                type="text"
                name="q"
                placeholder="Search for a course, topic or category…"
                className="flex-1 px-5 py-4 rounded-l-xl text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
              <button
                type="submit"
                className="bg-brand-gold text-brand-navy font-bold px-6 rounded-r-xl hover:bg-yellow-400 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                Find a Course
              </button>
            </form>

            <div className="flex flex-wrap gap-3">
              <Link href="/courses" className="bg-white text-brand-navy font-bold px-7 py-3.5 rounded-xl hover:bg-brand-light transition-colors text-sm">
                Browse All Courses
              </Link>
              <Link href="/enquiry" className="border-2 border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl hover:border-white hover:bg-white/10 transition-colors text-sm">
                Make an Enquiry
              </Link>
            </div>
          </div>

          {/* Hero city pills */}
          <div className="flex flex-wrap gap-3 mt-12">
            {cities.map((city) => (
              <Link
                key={city.id}
                href={`/cities/${city.slug}`}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm px-4 py-2 rounded-full transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────── */}
      <StatsBar />

      {/* ── CATEGORIES ───────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">What We Offer</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">Training Categories</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm">
              Six specialist subject areas covering every dimension of professional and organisational excellence.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group flex flex-col items-center text-center p-5 border-2 border-brand-border rounded-2xl hover:border-brand-blue hover:shadow-card-hover transition-all bg-white"
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">{cat.icon}</span>
                <span className="text-sm font-semibold text-brand-navy group-hover:text-brand-blue leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────── */}
      <WhyChooseUs />

      {/* ── FEATURED COURSES ─────────────────────────────────────── */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Popular Programmes</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">Featured Courses</h2>
            </div>
            <Link href="/courses" className="text-brand-blue text-sm font-semibold hover:underline shrink-0">
              View all courses →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredCourses.map((course) => (
              <CourseSummaryCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING DATES ───────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Schedule</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">Upcoming Course Dates</h2>
            </div>
            <Link href="/courses" className="text-brand-blue text-sm font-semibold hover:underline shrink-0">
              Full training calendar →
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-brand-border shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-navy text-white">
                  <th className="text-left px-5 py-3.5 font-semibold">Course</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Category</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Location</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Dates</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5"/>
                </tr>
              </thead>
              <tbody>
                {upcomingRuns.map((run, i) => (
                  <tr key={run.id} className={`border-t border-brand-border hover:bg-brand-light transition-colors ${i % 2 === 0 ? "bg-white" : "bg-brand-light/50"}`}>
                    <td className="px-5 py-3.5">
                      <Link href={`/courses/${run.course.slug}`} className="font-semibold text-brand-navy hover:text-brand-blue">
                        {run.course.title}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{run.course.level} · {run.course.durationValue} days</p>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{run.category.name}</td>
                    <td className="px-5 py-3.5">
                      <Link href={`/cities/${run.city.slug}`} className="flex items-center gap-1 text-gray-700 hover:text-brand-blue">
                        <svg className="w-3.5 h-3.5 text-brand-gold shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                        {run.city.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">
                      {new Date(run.startDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      {" – "}
                      {new Date(run.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={
                        run.status === "Available" ? "badge-status-available" :
                        run.status === "Limited" ? "badge-status-limited" :
                        "badge-status-full"
                      }>
                        {run.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/enquiry?course=${run.course.id}&city=${run.city.id}&run=${run.id}`}
                        className="text-xs font-bold text-white bg-brand-blue hover:bg-blue-700 px-3 py-1.5 rounded transition-colors whitespace-nowrap"
                      >
                        Book →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── IN-HOUSE CTA ─────────────────────────────────────────── */}
      <InhouseCTA />

      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <TestimonialsSection />

      {/* ── CLIENT LOGOS ─────────────────────────────────────────── */}
      <ClientLogosStrip />

      {/* ── NEWSLETTER ───────────────────────────────────────────── */}
      <NewsletterSignup />
    </>
  );
}
