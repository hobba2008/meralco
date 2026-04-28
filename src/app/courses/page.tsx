import type { Metadata } from "next";
import { categories, cities, courses, getUniqueDurations, getUniqueLevels, getUniqueMonths, enrichRun, courseRuns } from "@/data";
import CataloguePage from "./CataloguePage";

export const metadata: Metadata = {
  title: "All Courses",
  description: "Browse our full catalogue of professional development and management training courses.",
};

export default function CoursesPage() {
  const allCourses = courses.map((c) => {
    const category = categories.find((cat) => cat.id === c.categoryId)!;
    const runs = courseRuns
      .filter((r) => r.courseId === c.id)
      .map(enrichRun)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    return { ...c, category, runs };
  });

  return (
    <CataloguePage
      allCourses={allCourses}
      allRuns={courseRuns.map(enrichRun)}
      categories={categories}
      cities={cities}
      durations={getUniqueDurations()}
      levels={getUniqueLevels()}
      months={getUniqueMonths()}
    />
  );
}
