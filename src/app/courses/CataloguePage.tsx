"use client";

import { useState, useMemo } from "react";
import CourseSummaryCard from "@/components/CourseSummaryCard";
import CourseRunCard from "@/components/CourseRunCard";
import type { Category, City, CourseRunWithDetails, CourseWithDetails } from "@/data/types";

interface Props {
  allCourses: CourseWithDetails[];
  allRuns: CourseRunWithDetails[];
  categories: Category[];
  cities: City[];
  durations: number[];
  levels: string[];
  months: string[];
}

type ViewMode = "courses" | "dates";

export default function CataloguePage({ allCourses, allRuns, categories, cities, durations, levels, months }: Props) {
  const [view, setView] = useState<ViewMode>("courses");
  const [cityFilter, setCityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [durationFilter, setDurationFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      if (categoryFilter && course.category.slug !== categoryFilter) return false;
      if (levelFilter && course.level !== levelFilter) return false;
      if (durationFilter && String(course.durationValue) !== durationFilter) return false;
      if (cityFilter) {
        const hasCity = course.runs.some((r) => r.city.slug === cityFilter);
        if (!hasCity) return false;
      }
      return true;
    });
  }, [allCourses, cityFilter, categoryFilter, levelFilter, durationFilter]);

  const filteredRuns = useMemo(() => {
    return allRuns
      .filter((run) => {
        if (run.startDate < today) return false;
        if (run.status === "Cancelled") return false;
        if (cityFilter && run.city.slug !== cityFilter) return false;
        if (categoryFilter && run.category.slug !== categoryFilter) return false;
        if (levelFilter && run.course.level !== levelFilter) return false;
        if (durationFilter && String(run.course.durationValue) !== durationFilter) return false;
        if (monthFilter && !run.startDate.startsWith(monthFilter)) return false;
        return true;
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [allRuns, cityFilter, categoryFilter, levelFilter, durationFilter, monthFilter, today]);

  function formatMonth(ym: string) {
    const [y, m] = ym.split("-");
    return new Date(Number(y), Number(m) - 1).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
  }

  function resetFilters() {
    setCityFilter("");
    setCategoryFilter("");
    setLevelFilter("");
    setDurationFilter("");
    setMonthFilter("");
  }

  const hasFilters = cityFilter || categoryFilter || levelFilter || durationFilter || monthFilter;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-brand-navy mb-2">Course Catalogue</h1>
      <p className="text-gray-500 mb-8">
        Browse our full range of professional development courses and upcoming dates.
      </p>

      {/* Filters */}
      <div className="bg-brand-light rounded-xl p-5 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">City</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <option value="">All Cities</option>
              {cities.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Level</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
            >
              <option value="">All Levels</option>
              {levels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Duration (days)</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
            >
              <option value="">Any Duration</option>
              {durations.map((d) => (
                <option key={d} value={String(d)}>{d} days</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Month</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
            >
              <option value="">Any Month</option>
              {months.map((m) => (
                <option key={m} value={m}>{formatMonth(m)}</option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters && (
          <div className="mt-3 text-right">
            <button onClick={resetFilters} className="text-xs text-brand-blue hover:underline">
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* View toggle */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setView("courses")}
          className={`px-4 py-2 rounded text-sm font-medium border transition-colors ${
            view === "courses"
              ? "bg-brand-navy text-white border-brand-navy"
              : "border-gray-300 text-gray-600 hover:border-brand-navy"
          }`}
        >
          Courses ({filteredCourses.length})
        </button>
        <button
          onClick={() => setView("dates")}
          className={`px-4 py-2 rounded text-sm font-medium border transition-colors ${
            view === "dates"
              ? "bg-brand-navy text-white border-brand-navy"
              : "border-gray-300 text-gray-600 hover:border-brand-navy"
          }`}
        >
          Upcoming Dates ({filteredRuns.length})
        </button>
      </div>

      {/* Results */}
      {view === "courses" && (
        <>
          {filteredCourses.length === 0 ? (
            <p className="text-gray-500 text-sm">No courses match your filters.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseSummaryCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </>
      )}

      {view === "dates" && (
        <>
          {filteredRuns.length === 0 ? (
            <p className="text-gray-500 text-sm">No upcoming dates match your filters.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredRuns.map((run) => (
                <CourseRunCard key={run.id} run={run} showCourse showCity />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
