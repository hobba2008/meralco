import Link from "next/link";
import type { CourseRunWithDetails } from "@/data/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function statusBadge(status: CourseRunWithDetails["status"]) {
  const map: Record<string, string> = {
    Available: "badge-status-available",
    Limited: "badge-status-limited",
    Full: "badge-status-full",
    Cancelled: "badge-status-full",
  };
  return <span className={map[status] ?? "badge-status-available"}>{status}</span>;
}

interface Props {
  run: CourseRunWithDetails;
  showCourse?: boolean;
  showCity?: boolean;
}

export default function CourseRunCard({ run, showCourse = true, showCity = true }: Props) {
  const price = run.price ?? run.course.price;
  const currency = run.currency ?? run.course.currency;

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white">
      {showCourse && (
        <Link href={`/courses/${run.course.slug}`} className="font-semibold text-brand-blue hover:underline block mb-1">
          {run.course.title}
        </Link>
      )}

      <div className="flex flex-wrap gap-2 items-center mb-2 text-sm text-gray-600">
        <span>
          {formatDate(run.startDate)} – {formatDate(run.endDate)}
        </span>
        {showCity && (
          <Link href={`/cities/${run.city.slug}`} className="text-brand-blue hover:underline">
            {run.city.name}
          </Link>
        )}
      </div>

      <p className="text-xs text-gray-500 mb-2">{run.venue.name}</p>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-2 items-center">
          {statusBadge(run.status)}
          <span className="badge-level">{run.course.level}</span>
          <span className="text-xs text-gray-500">
            {run.course.durationValue} {run.course.durationUnit}
          </span>
        </div>
        <div className="text-right">
          <span className="font-semibold text-brand-navy">
            {currency} {price.toLocaleString("en-GB")}
          </span>
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        {run.status !== "Full" && run.status !== "Cancelled" ? (
          <Link
            href={`/enquiry?course=${run.course.id}&city=${run.city.id}&run=${run.id}`}
            className="btn-primary text-sm py-1.5 px-4"
          >
            Book / Enquire
          </Link>
        ) : (
          <Link href="/enquiry" className="btn-secondary text-sm py-1.5 px-4">
            Join Waiting List
          </Link>
        )}
      </div>
    </div>
  );
}
