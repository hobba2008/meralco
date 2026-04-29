"use client";

import { useState } from "react";
import Link from "next/link";
import type { CourseWithDetails, CourseRunWithDetails } from "@/data/types";

interface Props {
  course: CourseWithDetails;
  upcomingRuns: CourseRunWithDetails[];
}

const TABS = ["Overview", "Course Outline", "Dates & Fees", "Who Should Attend"] as const;
type Tab = (typeof TABS)[number];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function CourseDetailTabs({ course, upcomingRuns }: Props) {
  const [active, setActive] = useState<Tab>("Overview");

  return (
    <div>
      {/* Tab strip */}
      <div className="flex border-b border-brand-border gap-0 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors -mb-px ${
              active === tab
                ? "border-brand-blue text-brand-blue"
                : "border-transparent text-gray-500 hover:text-brand-navy"
            }`}
          >
            {tab}
            {tab === "Dates & Fees" && upcomingRuns.length > 0 && (
              <span className="ml-1.5 bg-brand-blue text-white text-xs rounded-full px-1.5 py-0.5 font-bold">
                {upcomingRuns.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="pt-8">
        {active === "Overview" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-bold text-brand-navy mb-3">Programme Overview</h2>
              <p className="text-gray-600 leading-relaxed">{course.description}</p>
            </div>

            {course.objectives.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-brand-navy mb-4">Learning Objectives</h2>
                <ul className="space-y-3">
                  {course.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                      </span>
                      <span className="text-sm leading-relaxed">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.prerequisites && (
              <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-4">
                <p className="text-sm font-bold text-amber-800 mb-1">Prerequisites</p>
                <p className="text-sm text-amber-900">{course.prerequisites}</p>
              </div>
            )}

            <div className="bg-brand-light rounded-xl p-4 border border-brand-border">
              <p className="text-sm font-bold text-brand-navy mb-1">Certificate Awarded</p>
              <p className="text-sm text-gray-600">{course.certificateAwarded}</p>
            </div>
          </div>
        )}

        {active === "Course Outline" && (
          <div>
            <h2 className="text-lg font-bold text-brand-navy mb-6">Programme Outline</h2>
            <ol className="space-y-3">
              {course.outline.map((item, i) => (
                <li key={i} className="flex items-start gap-4 p-4 border border-brand-border rounded-xl hover:border-brand-blue hover:bg-brand-light transition-all">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-navy text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 font-medium text-sm leading-relaxed pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {active === "Dates & Fees" && (
          <div>
            <h2 className="text-lg font-bold text-brand-navy mb-2">Scheduled Dates & Fees</h2>
            <p className="text-sm text-gray-500 mb-6">All fees are per delegate and exclude VAT where applicable.</p>

            {upcomingRuns.length === 0 ? (
              <div className="text-center py-10 border-2 border-dashed border-brand-border rounded-xl">
                <p className="text-gray-500 mb-3">No dates currently scheduled.</p>
                <Link href="/enquiry" className="text-brand-blue font-semibold hover:underline text-sm">
                  Enquire about future dates →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingRuns.map((run) => {
                  const price = run.price ?? run.course.price;
                  const currency = run.currency ?? run.course.currency;
                  return (
                    <div key={run.id} className="border border-brand-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-brand-blue hover:shadow-card transition-all bg-white">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                        <div>
                          <p className="font-semibold text-brand-navy text-sm">{formatDate(run.startDate)}</p>
                          <p className="text-xs text-gray-400">to {formatDate(run.endDate)}</p>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <svg className="w-4 h-4 text-brand-gold shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                          <Link href={`/cities/${run.city.slug}`} className="font-medium hover:text-brand-blue">{run.city.name}</Link>
                        </div>
                        <p className="text-xs text-gray-400">{run.venue.name}</p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <p className="font-bold text-brand-navy">{currency} {price.toLocaleString("en-GB")}</p>
                          <div className="flex justify-end mt-1">
                            <span className={
                              run.status === "Available" ? "badge-status-available" :
                              run.status === "Limited" ? "badge-status-limited" :
                              "badge-status-full"
                            }>
                              {run.status} {run.status !== "Full" ? `· ${run.availableSeats} places` : ""}
                            </span>
                          </div>
                        </div>
                        {run.status !== "Full" ? (
                          <Link
                            href={`/enquiry?course=${run.courseId}&city=${run.cityId}&run=${run.id}`}
                            className="bg-brand-blue text-white font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                          >
                            Book Now
                          </Link>
                        ) : (
                          <Link href="/enquiry" className="border border-gray-300 text-gray-600 font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-brand-light transition-colors whitespace-nowrap">
                            Waiting List
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {active === "Who Should Attend" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-bold text-brand-navy mb-4">Who Should Attend</h2>
              <ul className="space-y-3">
                {course.whoShouldAttend.map((who, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 border border-brand-border rounded-xl text-sm text-gray-700">
                    <svg className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                    {who}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-light rounded-xl p-5 border border-brand-border">
              <h3 className="font-bold text-brand-navy mb-2 text-sm">Training Methodology</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our courses combine expert-led presentations with interactive workshops, real-world case studies, syndicate group exercises and open discussion. Delegates are encouraged to bring their own business challenges to apply learning in context.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
