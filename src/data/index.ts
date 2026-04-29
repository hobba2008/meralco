import { categories } from "./categories";
import { cities } from "./cities";
import { venues } from "./venues";
import { courses } from "./courses";
import { courseRuns } from "./courseRuns";
import type {
  Category,
  City,
  Course,
  CourseRun,
  CourseRunWithDetails,
  CourseWithDetails,
  Venue,
} from "./types";

export type { Category, City, Course, CourseRun, CourseRunWithDetails, CourseWithDetails, Venue };
export { categories, cities, venues, courses, courseRuns };

// ---------- Look-ups ----------

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getVenueById(id: string): Venue | undefined {
  return venues.find((v) => v.id === id);
}

export function getVenuesByCityId(cityId: string): Venue[] {
  return venues.filter((v) => v.cityId === cityId);
}

export function getCourseRunById(id: string): CourseRun | undefined {
  return courseRuns.find((r) => r.id === id);
}

// ---------- Joined queries ----------

export function enrichRun(run: CourseRun): CourseRunWithDetails {
  const course = courses.find((c) => c.id === run.courseId)!;
  const city = cities.find((c) => c.id === run.cityId)!;
  const venue = venues.find((v) => v.id === run.venueId)!;
  const category = categories.find((cat) => cat.id === course.categoryId)!;
  return { ...run, course, city, venue, category };
}

export function getCourseWithDetails(slug: string): CourseWithDetails | undefined {
  const course = getCourseBySlug(slug);
  if (!course) return undefined;
  const category = categories.find((c) => c.id === course.categoryId)!;
  const runs = courseRuns
    .filter((r) => r.courseId === course.id)
    .map(enrichRun)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  return { ...course, category, runs };
}

export function getCityWithCourses(slug: string): { city: City; runs: CourseRunWithDetails[] } | undefined {
  const city = getCityBySlug(slug);
  if (!city) return undefined;
  const runs = courseRuns
    .filter((r) => r.cityId === city.id)
    .map(enrichRun)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  return { city, runs };
}

export function getCategoryWithCourses(slug: string): { category: Category; courses: CourseWithDetails[] } | undefined {
  const category = getCategoryBySlug(slug);
  if (!category) return undefined;
  const categoryCourses = courses
    .filter((c) => c.categoryId === category.id)
    .map((c) => getCourseWithDetails(c.slug)!);
  return { category, courses: categoryCourses };
}

// ---------- Catalogue / filter helpers ----------

export interface CatalogueFilters {
  citySlug?: string;
  categorySlug?: string;
  durationDays?: number;
  level?: string;
  month?: string; // "YYYY-MM"
}

export function getFilteredRuns(filters: CatalogueFilters): CourseRunWithDetails[] {
  let runs = courseRuns.map(enrichRun);

  if (filters.citySlug) {
    const city = getCityBySlug(filters.citySlug);
    if (city) runs = runs.filter((r) => r.cityId === city.id);
  }
  if (filters.categorySlug) {
    const cat = getCategoryBySlug(filters.categorySlug);
    if (cat) runs = runs.filter((r) => r.category.id === cat.id);
  }
  if (filters.level) {
    runs = runs.filter((r) => r.course.level === filters.level);
  }
  if (filters.durationDays) {
    runs = runs.filter((r) => r.course.durationValue === filters.durationDays);
  }
  if (filters.month) {
    runs = runs.filter((r) => r.startDate.startsWith(filters.month!));
  }

  return runs.sort((a, b) => a.startDate.localeCompare(b.startDate));
}

// ---------- Enquiry form options ----------

export function getEnquiryOptions() {
  return {
    courses: courses.map((c) => ({ id: c.id, title: c.title, slug: c.slug })),
    cities: cities.map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
    upcomingRuns: courseRuns
      .filter((r) => r.status !== "Cancelled" && r.startDate >= new Date().toISOString().slice(0, 10))
      .map(enrichRun)
      .sort((a, b) => a.startDate.localeCompare(b.startDate)),
  };
}

// ---------- Unique filter values for catalogue UI ----------

export function getUniqueDurations(): number[] {
  return [...new Set(courses.map((c) => c.durationValue))].sort((a, b) => a - b);
}

export function getUniqueLevels(): string[] {
  const order = ["Foundation", "Intermediate", "Advanced", "Professional"];
  const set = new Set(courses.map((c) => c.level));
  return order.filter((l) => set.has(l as Course["level"]));
}

export function getUniqueMonths(): string[] {
  return [
    ...new Set(
      courseRuns
        .filter((r) => r.startDate >= new Date().toISOString().slice(0, 10))
        .map((r) => r.startDate.slice(0, 7))
    ),
  ].sort();
}
