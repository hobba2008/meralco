import Link from "next/link";
import type { CourseWithDetails } from "@/data/types";

interface Props {
  course: CourseWithDetails;
}

export default function CourseSummaryCard({ course }: Props) {
  const upcomingRuns = course.runs.filter((r) => r.status !== "Cancelled");
  const cities = [...new Set(upcomingRuns.map((r) => r.city.name))];

  return (
    <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-white flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-2">
        <Link href={`/courses/${course.slug}`} className="font-semibold text-brand-navy hover:text-brand-blue text-lg leading-tight">
          {course.title}
        </Link>
        <span className="badge-level shrink-0 mt-0.5">{course.level}</span>
      </div>

      <p className="text-xs text-brand-blue mb-2 font-medium">
        {course.category.icon} {course.category.name}
      </p>

      <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">{course.description}</p>

      <div className="text-xs text-gray-500 mb-3 space-y-1">
        <div>
          <strong>Duration:</strong> {course.durationValue} {course.durationUnit}
        </div>
        {cities.length > 0 && (
          <div>
            <strong>Available in:</strong> {cities.join(" · ")}
          </div>
        )}
        {upcomingRuns.length > 0 && (
          <div>
            <strong>Next date:</strong>{" "}
            {new Date(upcomingRuns[0].startDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="font-bold text-brand-navy">
          {course.currency} {course.price.toLocaleString("en-GB")}
        </span>
        <Link href={`/courses/${course.slug}`} className="btn-primary text-sm py-1.5 px-4">
          View Course
        </Link>
      </div>
    </div>
  );
}
