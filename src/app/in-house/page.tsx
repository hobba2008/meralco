import type { Metadata } from "next";
import Link from "next/link";
import { categories, courses } from "@/data";

export const metadata: Metadata = {
  title: "In-House Training",
  description: "Meralco Training can deliver any of our courses as a private, customised programme at your premises. Contact us to discuss your requirements.",
};

const process = [
  { step: "01", title: "Initial Consultation", body: "We discuss your training objectives, target audience and preferred schedule. This call typically takes 30–45 minutes and is completely free." },
  { step: "02", title: "Needs Analysis", body: "We conduct a brief training needs analysis to ensure the programme is precisely aligned to your organisation's requirements and sector context." },
  { step: "03", title: "Tailored Proposal", body: "We provide a fully costed proposal within 48 hours, including a customised course outline, suggested faculty and indicative timeline." },
  { step: "04", title: "Delivery", body: "Our expert trainer delivers the programme at your premises, a venue of your choice, or a Meralco training centre — whichever suits your team best." },
];

const benefits = [
  { icon: "💰", title: "Cost Effective", body: "For groups of six or more, in-house delivery typically costs significantly less than sending individuals on open courses." },
  { icon: "🎯", title: "Fully Bespoke", body: "Content, case studies and exercises are customised to your industry, your team and your specific business challenges." },
  { icon: "📅", title: "Your Schedule", body: "We work around your operations — mornings, evenings, weekends, or spread across multiple days as required." },
  { icon: "👥", title: "Team Cohesion", body: "Training your team together builds shared language, tools and habits that sustain improvement long after the programme ends." },
  { icon: "🌍", title: "Anywhere in the World", body: "We deliver in-house programmes globally. Whether your team is in London, Dubai, Istanbul or anywhere else, we can come to you." },
  { icon: "📊", title: "Measurable ROI", body: "We work with you to define success metrics before delivery and provide post-programme evaluation to demonstrate impact." },
];

export default function InHousePage() {
  const availableCourses = courses.map((c) => {
    const cat = categories.find((cat) => cat.id === c.categoryId)!;
    return { ...c, category: cat };
  });

  return (
    <div className="bg-white">
      {/* Hero */}
      <div
        className="relative py-20 px-4 text-white overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0066cc 0%, #1a2e4a 100%)" }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5"/>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5"/>
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-3">Bespoke Corporate Training</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            In-House Training<br />Tailored to Your Organisation
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Bring expert Meralco Training directly to your team. Every course in our catalogue can be delivered privately — customised, on your schedule, at your location.
          </p>
          <Link href="/enquiry?type=inhouse" className="inline-block bg-brand-gold text-brand-navy font-extrabold px-10 py-4 rounded-xl hover:bg-yellow-400 transition-colors text-base">
            Request a Proposal
          </Link>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Why In-House?</p>
            <h2 className="text-2xl font-bold text-brand-navy">The Advantages of Private Delivery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-2xl p-6 border border-brand-border shadow-card">
                <span className="text-3xl mb-3 block">{b.icon}</span>
                <h3 className="font-bold text-brand-navy mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">How It Works</p>
            <h2 className="text-2xl font-bold text-brand-navy">From Enquiry to Delivery in Four Steps</h2>
          </div>
          <div className="space-y-6">
            {process.map((p, i) => (
              <div key={p.step} className="flex items-start gap-6 p-6 border border-brand-border rounded-2xl">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-navy text-brand-gold font-extrabold text-lg flex items-center justify-center">
                  {p.step}
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy mb-1">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available courses */}
      <section className="py-16 px-4 bg-brand-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Available as In-House</p>
            <h2 className="text-2xl font-bold text-brand-navy">All Our Courses — Delivered Your Way</h2>
            <p className="text-gray-500 mt-2 text-sm">Every course in our catalogue is available for private, customised delivery.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableCourses.map((course) => (
              <div key={course.id} className="bg-white border border-brand-border rounded-xl p-4 flex items-start gap-3">
                <span className="text-2xl shrink-0">{course.category.icon}</span>
                <div>
                  <p className="text-xs text-brand-blue font-semibold mb-0.5">{course.category.name}</p>
                  <h3 className="font-bold text-brand-navy text-sm leading-tight mb-1">{course.title}</h3>
                  <p className="text-xs text-gray-400">{course.level} · {course.durationValue} {course.durationUnit}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">
            Don't see what you need?{" "}
            <Link href="/enquiry" className="text-brand-blue font-semibold hover:underline">
              Contact us about a fully bespoke programme.
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy py-14 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Discuss Your Requirements?</h2>
          <p className="text-white/70 mb-6 text-sm">Speak with one of our programme advisers. We'll get back to you within one business day.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/enquiry?type=inhouse" className="bg-brand-gold text-brand-navy font-extrabold px-8 py-3.5 rounded-xl hover:bg-yellow-400 transition-colors">
              Request a Proposal
            </Link>
            <a href="tel:+442071234567" className="border-2 border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:border-white hover:bg-white/10 transition-colors">
              Call +44 (0)20 7123 4567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
