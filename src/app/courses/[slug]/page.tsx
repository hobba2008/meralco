import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { courses, getCourseWithDetails } from "@/data";
import CourseRunCard from "@/components/CourseRunCard";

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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-1 flex-wrap">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/courses" className="hover:underline">Courses</Link>
        <span>/</span>
        <Link href={`/categories/${course.category.slug}`} className="hover:underline">
          {course.category.name}
        </Link>
        <span>/</span>
        <span className="text-gray-800">{course.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          <p className="text-sm text-brand-blue font-medium mb-2">
            {course.category.icon} {course.category.name}
          </p>
          <h1 className="text-3xl font-bold text-brand-navy mb-3">{course.title}</h1>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="badge-level">{course.level}</span>
            <span className="badge-level bg-gray-100 text-gray-700">
              {course.durationValue} {course.durationUnit}
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed mb-8">{course.description}</p>

          {course.objectives.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-brand-navy mb-3">Learning Objectives</h2>
              <ul className="space-y-2">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex gap-2 text-gray-700 text-sm">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    {obj}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.outline.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-brand-navy mb-3">Course Outline</h2>
              <ol className="space-y-2 list-decimal list-inside">
                {course.outline.map((item, i) => (
                  <li key={i} className="text-gray-700 text-sm">{item}</li>
                ))}
              </ol>
            </section>
          )}

          {course.whoShouldAttend.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-brand-navy mb-3">Who Should Attend</h2>
              <ul className="space-y-1">
                {course.whoShouldAttend.map((who, i) => (
                  <li key={i} className="text-gray-700 text-sm flex gap-2">
                    <span className="text-brand-blue shrink-0">•</span>
                    {who}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.prerequisites && (
            <section className="mb-8 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h2 className="text-sm font-bold text-amber-800 mb-1">Prerequisites</h2>
              <p className="text-sm text-amber-900">{course.prerequisites}</p>
            </section>
          )}

          <div className="bg-brand-light rounded-lg p-4 text-sm text-gray-700">
            <strong>Certificate Awarded:</strong> {course.certificateAwarded}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm sticky top-6">
            <div className="text-2xl font-bold text-brand-navy mb-1">
              {course.currency} {course.price.toLocaleString("en-GB")}
            </div>
            <p className="text-xs text-gray-500 mb-4">per delegate (exc. VAT)</p>

            <Link
              href={`/enquiry?course=${course.id}`}
              className="btn-primary w-full text-center block mb-3"
            >
              Book / Enquire
            </Link>

            <div className="space-y-2 text-sm text-gray-600 border-t pt-4 mt-2">
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="font-medium text-brand-navy">
                  {course.durationValue} {course.durationUnit}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Level</span>
                <span className="font-medium text-brand-navy">{course.level}</span>
              </div>
              <div className="flex justify-between">
                <span>Upcoming dates</span>
                <span className="font-medium text-brand-navy">{upcomingRuns.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming dates */}
      {upcomingRuns.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-brand-navy mb-6">Upcoming Dates</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {upcomingRuns.map((run) => (
              <CourseRunCard key={run.id} run={run} showCourse={false} showCity />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
