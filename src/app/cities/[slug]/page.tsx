import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { cities, getCityWithCourses, getVenuesByCityId } from "@/data";
import CourseRunCard from "@/components/CourseRunCard";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = getCityWithCourses(params.slug);
  if (!result) return {};
  return {
    title: `Training Courses in ${result.city.name}`,
    description: result.city.description,
  };
}

export default function CityPage({ params }: Props) {
  const result = getCityWithCourses(params.slug);
  if (!result) notFound();

  const { city, runs } = result;
  const today = new Date().toISOString().slice(0, 10);
  const upcomingRuns = runs.filter((r) => r.startDate >= today && r.status !== "Cancelled");
  const venues = getVenuesByCityId(city.id);

  // Unique courses in this city
  const courseMap: Record<string, (typeof upcomingRuns)[0]["course"]> = {};
  for (const r of upcomingRuns) courseMap[r.course.id] = r.course;
  const uniqueCourses = Object.values(courseMap);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-1 flex-wrap">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/courses" className="hover:underline">Courses</Link>
        <span>/</span>
        <span className="text-gray-800">{city.name}</span>
      </nav>

      {/* Header */}
      <div className="bg-brand-navy text-white rounded-xl px-8 py-10 mb-10">
        <p className="text-brand-gold text-sm font-medium mb-1 uppercase tracking-wide">{city.country}</p>
        <h1 className="text-3xl font-bold mb-3">Training Courses in {city.name}</h1>
        <p className="text-white/80 max-w-2xl">{city.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {upcomingRuns.length === 0 ? (
            <div className="text-gray-500 py-8 text-center">
              <p className="text-lg mb-2">No upcoming dates currently scheduled for {city.name}.</p>
              <Link href="/enquiry" className="btn-primary inline-block mt-2">
                Enquire About {city.name} Dates
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-brand-navy mb-4">
                Upcoming Dates in {city.name} ({upcomingRuns.length})
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {upcomingRuns.map((run) => (
                  <CourseRunCard key={run.id} run={run} showCourse showCity={false} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-1 space-y-6">
          {/* Courses available */}
          {uniqueCourses.length > 0 && (
            <div className="bg-brand-light rounded-xl p-5">
              <h3 className="font-bold text-brand-navy mb-3 text-sm">Courses Available</h3>
              <ul className="space-y-1">
                {uniqueCourses.map((course) => (
                  <li key={course.id}>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="text-sm text-brand-blue hover:underline"
                    >
                      {course.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Venues */}
          {venues.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-brand-navy mb-3 text-sm">Training Venues</h3>
              {venues.map((venue) => (
                <div key={venue.id} className="mb-3 last:mb-0">
                  <p className="text-sm font-medium text-gray-800">{venue.name}</p>
                  <p className="text-xs text-gray-500">{venue.address}</p>
                </div>
              ))}
            </div>
          )}

          <Link href={`/enquiry?city=${city.id}`} className="btn-primary block text-center">
            Enquire About {city.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
