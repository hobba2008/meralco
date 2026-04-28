import Link from "next/link";
import { categories, cities, courses, courseRuns, enrichRun } from "@/data";
import CourseSummaryCard from "@/components/CourseSummaryCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meralco Training | Professional Development Courses Worldwide",
};

export default function HomePage() {
  const featuredCourses = courses
    .filter((c) => c.featured)
    .map((c) => {
      const cat = categories.find((cat) => cat.id === c.categoryId)!;
      const runs = courseRuns
        .filter((r) => r.courseId === c.id)
        .map(enrichRun)
        .sort((a, b) => a.startDate.localeCompare(b.startDate));
      return { ...c, category: cat, runs };
    });

  const upcomingRuns = courseRuns
    .filter(
      (r) =>
        r.status !== "Cancelled" &&
        r.startDate >= new Date().toISOString().slice(0, 10)
    )
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 6)
    .map(enrichRun);

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            World-Class Professional Development Training
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Develop your skills with industry-leading programmes delivered in London, Dubai, Istanbul and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses" className="btn-primary text-base px-8 py-3">
              Browse All Courses
            </Link>
            <Link href="/enquiry" className="btn-secondary text-base px-8 py-3 border-white text-white hover:bg-white hover:text-brand-navy">
              Make an Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* Cities strip */}
      <section className="bg-brand-light py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-gray-500 mb-4 uppercase tracking-wide font-medium">
            Training Locations
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {cities.map((city) => (
              <Link
                key={city.id}
                href={`/cities/${city.slug}`}
                className="bg-white border border-gray-200 rounded-full px-6 py-2 text-sm font-medium hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors"
              >
                {city.name}, {city.country}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-14 px-4 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-brand-navy mb-8 text-center">Training Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="flex flex-col items-center text-center p-4 border border-gray-200 rounded-xl hover:border-brand-blue hover:shadow-md transition-all"
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="text-sm font-medium text-brand-navy">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="py-14 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-brand-navy">Featured Courses</h2>
            <Link href="/courses" className="text-brand-blue text-sm font-medium hover:underline">
              View all courses →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseSummaryCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming dates */}
      <section className="py-14 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-brand-navy">Upcoming Course Dates</h2>
          <Link href="/courses" className="text-brand-blue text-sm font-medium hover:underline">
            Full schedule →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-brand-navy text-white">
                <th className="text-left px-4 py-3">Course</th>
                <th className="text-left px-4 py-3">City</th>
                <th className="text-left px-4 py-3">Dates</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {upcomingRuns.map((run, i) => (
                <tr key={run.id} className={i % 2 === 0 ? "bg-white" : "bg-brand-light"}>
                  <td className="px-4 py-3">
                    <Link href={`/courses/${run.course.slug}`} className="font-medium text-brand-blue hover:underline">
                      {run.course.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/cities/${run.city.slug}`} className="hover:underline text-gray-700">
                      {run.city.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(run.startDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    –{" "}
                    {new Date(run.endDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={
                      run.status === "Available" ? "badge-status-available" :
                      run.status === "Limited" ? "badge-status-limited" :
                      "badge-status-full"
                    }>
                      {run.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/enquiry?course=${run.course.id}&city=${run.city.id}&run=${run.id}`}
                      className="text-brand-blue text-xs font-medium hover:underline whitespace-nowrap"
                    >
                      Book →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
