"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { CourseRunWithDetails } from "@/data/types";

interface CourseOption {
  id: string;
  title: string;
  slug: string;
}

interface CityOption {
  id: string;
  name: string;
  slug: string;
}

interface Props {
  courses: CourseOption[];
  cities: CityOption[];
  upcomingRuns: CourseRunWithDetails[];
}

function formatRunLabel(run: CourseRunWithDetails): string {
  const start = new Date(run.startDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const end = new Date(run.endDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${run.city.name} · ${start} – ${end} (${run.status})`;
}

export default function EnquiryForm({ courses, cities, upcomingRuns }: Props) {
  const searchParams = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organisation: "",
    courseId: searchParams.get("course") ?? "",
    cityId: searchParams.get("city") ?? "",
    courseRunId: searchParams.get("run") ?? "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Filter runs based on selected course and city
  const filteredRuns = upcomingRuns.filter((r) => {
    if (form.courseId && r.courseId !== form.courseId) return false;
    if (form.cityId && r.cityId !== form.cityId) return false;
    return true;
  });

  // When course changes, reset run if it no longer matches
  useEffect(() => {
    if (form.courseRunId) {
      const still = filteredRuns.find((r) => r.id === form.courseRunId);
      if (!still) setForm((f) => ({ ...f, courseRunId: "" }));
    }
  }, [form.courseId, form.cityId]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.courseId) {
      setError("Please complete all required fields.");
      return;
    }
    // In production this would call an API route / server action
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-3">✓</div>
        <h2 className="text-xl font-bold text-green-800 mb-2">Enquiry Received</h2>
        <p className="text-green-700">
          Thank you, {form.name}. We will be in touch at <strong>{form.email}</strong> within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded px-4 py-3 text-sm">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Telephone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Organisation</label>
          <input
            type="text"
            name="organisation"
            value={form.organisation}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Course <span className="text-red-500">*</span>
        </label>
        <select
          name="courseId"
          value={form.courseId}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
        >
          <option value="">— Select a course —</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred City</label>
          <select
            name="cityId"
            value={form.cityId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          >
            <option value="">— Any city —</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Date</label>
          <select
            name="courseRunId"
            value={form.courseRunId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
            disabled={filteredRuns.length === 0}
          >
            <option value="">
              {filteredRuns.length === 0 ? "— Select a course first —" : "— Any date —"}
            </option>
            {filteredRuns.map((run) => (
              <option key={run.id} value={run.id}>{formatRunLabel(run)}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Additional Information or Requirements
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          placeholder="For example: number of delegates, special requirements, request for in-house delivery…"
        />
      </div>

      <button type="submit" className="btn-primary w-full py-3 text-base">
        Submit Enquiry
      </button>

      <p className="text-xs text-gray-400 text-center">
        Your information will only be used to respond to your enquiry. We will not share it with third parties.
      </p>
    </form>
  );
}
