import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { courses, getCourseWithDetails, categories, courseRuns, enrichRun } from "@/data";
import CourseDetailTabs from "./CourseDetailTabs";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourseWithDetails(params.slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.description.slice(0, 160),
  };
}

export default function CourseDetailPage({ params }: Props) {
  const course = getCourseWithDetails(params.slug);
  if (!course) notFound();

  const today = new Date().toISOString().slice(0, 10);
  const upcomingRuns = course.runs.filter((r) => r.startDate >= today && r.status !== "Cancelled");
  const availableCities = [...new Set(upcomingRuns.map((r) => r.city.name))];

  // Related courses — same category, different course
  const related = courses
    .filter((c) => c.categoryId === course.categoryId && c.id !== course.id)
    .slice(0, 3)
    .map((c) => {
      const category = categories.find((cat) => cat.id === c.categoryId)!;
      const runs = courseRuns.filter((r) => r.courseId === c.id).map(enrichRun).sort((a, b) => a.startDate.localeCompare(b.startDate));
      return { ...c, category, runs };
    });

  return (
    <div className="bg-white">
      {/* Page header band */}
      <div className="bg-brand-navy text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="text-xs text-white/50 mb-4 flex gap-1 flex-wrap items-center">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <span>/</span>
            <Link href={`/categories/${course.category.slug}`} className="hover:text-white transition-colors">{course.category.name}</Link>
            <span>/</span>
            <span className="text-white/80">{course.title}</span>
          </nav>

          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
                {course.category.icon} {course.category.name}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">{course.title}</h1>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full">{course.level}</span>
                <span className="bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full">{course.durationValue} {course.durationUnit}</span>
                {availableCities.map((city) => (
                  <span key={city} className="bg-brand-gold/20 text-brand-gold text-xs font-semibold px-3 py-1 rounded-full">📍 {city}</span>
                ))}
              </div>
            </div>

            {/* Quick action buttons (header) */}
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link href={`/enquiry?course=${course.id}`} className="bg-brand-gold text-brand-navy font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-yellow-400 transition-colors">
                Book / Enquire
              </Link>
              <Link href="/in-house" className="border border-white/40 text-white font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-white/10 transition-colors">
                Run In-House
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main — tabbed content */}
          <div className="lg:col-span-2">
            <CourseDetailTabs course={course} upcomingRuns={upcomingRuns} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border-2 border-brand-border rounded-2xl p-6 shadow-card sticky top-28">
              <div className="text-3xl font-extrabold text-brand-navy mb-0.5">
                {course.currency} {course.price.toLocaleString("en-GB")}
              </div>
              <p className="text-xs text-gray-400 mb-5">per delegate (excl. VAT)</p>

              <div className="space-y-2.5 mb-5">
                <Link href={`/enquiry?course=${course.id}`} className="flex items-center justify-center gap-2 bg-brand-blue text-white font-bold px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors w-full text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  Book / Enquire Now
                </Link>
                <Link href="/in-house" className="flex items-center justify-center gap-2 border-2 border-brand-blue text-brand-blue font-semibold px-4 py-3 rounded-xl hover:bg-brand-blue hover:text-white transition-colors w-full text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  Run This Course In-House
                </Link>
                <button className="flex items-center justify-center gap-2 border border-gray-200 text-gray-600 font-semibold px-4 py-2.5 rounded-xl hover:bg-brand-light transition-colors w-full text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  Download Course Brochure
                </button>
              </div>

              <div className="border-t border-brand-border pt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Duration</span>
                  <span className="font-semibold text-brand-navy">{course.durationValue} {course.durationUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Level</span>
                  <span className="font-semibold text-brand-navy">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Upcoming dates</span>
                  <span className="font-semibold text-brand-navy">{upcomingRuns.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Certificate</span>
                  <span className="font-semibold text-brand-navy text-right max-w-[160px] leading-tight">Awarded on completion</span>
                </div>
              </div>

              {/* Accreditation badges */}
              <div className="border-t border-brand-border mt-4 pt-4">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wide">Accreditations</p>
                <div className="flex flex-wrap gap-1.5">
                  {["CPD Certified", "ILM Recognised", "ISO 9001"].map((badge) => (
                    <span key={badge} className="text-xs border border-brand-blue/30 text-brand-blue font-medium px-2 py-0.5 rounded">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related courses */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-brand-border pt-12">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Related Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((rc) => {
                const nextRun = rc.runs.find((r) => r.startDate >= today);
                return (
                  <Link
                    key={rc.id}
                    href={`/courses/${rc.slug}`}
                    className="group border border-brand-border rounded-xl p-5 hover:border-brand-blue hover:shadow-card transition-all bg-white"
                  >
                    <p className="text-xs text-brand-blue font-semibold mb-1">{rc.category.icon} {rc.category.name}</p>
                    <h3 className="font-bold text-brand-navy group-hover:text-brand-blue text-sm leading-snug mb-2">{rc.title}</h3>
                    <p className="text-xs text-gray-400">{rc.level} · {rc.durationValue} days</p>
                    {nextRun && (
                      <p className="text-xs text-gray-400 mt-1">
                        Next: {new Date(nextRun.startDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} — {nextRun.city.name}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
