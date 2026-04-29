import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { categories, getCategoryWithCourses } from "@/data";
import CourseSummaryCard from "@/components/CourseSummaryCard";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = getCategoryWithCourses(params.slug);
  if (!result) return {};
  return {
    title: `${result.category.name} Courses`,
    description: result.category.description,
  };
}

export default function CategoryPage({ params }: Props) {
  const result = getCategoryWithCourses(params.slug);
  if (!result) notFound();

  const { category, courses } = result;
  const today = new Date().toISOString().slice(0, 10);
  const totalUpcomingRuns = courses.reduce(
    (acc, c) => acc + c.runs.filter((r) => r.startDate >= today && r.status !== "Cancelled").length,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-1 flex-wrap">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/courses" className="hover:underline">Courses</Link>
        <span>/</span>
        <span className="text-gray-800">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <span className="text-5xl">{category.icon}</span>
        <div>
          <h1 className="text-3xl font-bold text-brand-navy mb-2">{category.name}</h1>
          <p className="text-gray-600 max-w-2xl">{category.description}</p>
          <p className="text-sm text-gray-400 mt-2">
            {courses.length} course{courses.length !== 1 ? "s" : ""} · {totalUpcomingRuns} upcoming date{totalUpcomingRuns !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Browse other categories */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories
          .filter((c) => c.id !== category.id)
          .map((c) => (
            <Link
              key={c.id}
              href={`/categories/${c.slug}`}
              className="text-sm border border-gray-200 rounded-full px-4 py-1 hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors"
            >
              {c.icon} {c.name}
            </Link>
          ))}
      </div>

      {courses.length === 0 ? (
        <p className="text-gray-500">No courses currently available in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseSummaryCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
