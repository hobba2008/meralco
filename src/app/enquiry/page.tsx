import type { Metadata } from "next";
import { Suspense } from "react";
import { getEnquiryOptions } from "@/data";
import EnquiryForm from "./EnquiryForm";

export const metadata: Metadata = {
  title: "Enquire or Book a Course",
  description: "Get in touch to book a place on one of our professional development courses or to request a bespoke programme.",
};

export default function EnquiryPage() {
  const { courses, cities, upcomingRuns } = getEnquiryOptions();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-brand-navy mb-2">Enquire or Book a Course</h1>
      <p className="text-gray-500 mb-8">
        Complete the form below and a member of our team will be in touch within one business day.
      </p>
      <Suspense fallback={<div className="text-gray-400 text-sm">Loading form…</div>}>
        <EnquiryForm courses={courses} cities={cities} upcomingRuns={upcomingRuns} />
      </Suspense>
    </div>
  );
}
