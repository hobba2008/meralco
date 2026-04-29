import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/data";

export const metadata: Metadata = {
  title: "About Meralco Training",
  description: "Meralco Training has been delivering world-class professional development programmes since 1998. Learn about our history, values, accreditations and global locations.",
};

const team = [
  { name: "Dr. Jonathan Ashby", title: "Chief Executive Officer", bio: "25 years in executive education. Former visiting fellow at London Business School." },
  { name: "Layla Al-Rashid", title: "Head of Programme Development", bio: "Ex-McKinsey consultant with deep expertise in leadership and organisational effectiveness." },
  { name: "Marcus Osei", title: "Director of Operations – GCC", bio: "Oversees delivery across Dubai and the wider Gulf region. MBA from INSEAD." },
  { name: "Dr. Elif Şahin", title: "Senior Programme Director", bio: "Leads our Istanbul hub. Specialist in cross-cultural management and HR transformation." },
];

const accreditations = [
  { name: "CPD Certification Service", id: "Centre #MC-4821", desc: "All our courses are certified by the CPD Certification Service, one of the most widely recognised accreditation bodies in the United Kingdom." },
  { name: "ILM – Institute of Leadership & Management", id: "Recognised Provider", desc: "ILM recognition confirms our programmes meet the highest standards in leadership and management development." },
  { name: "CMI – Chartered Management Institute", id: "Approved Centre", desc: "Our management programmes are CMI-approved, allowing eligible delegates to pursue CMI qualifications." },
  { name: "BAC – British Accreditation Council", id: "Accredited Institution", desc: "BAC accreditation validates our governance, quality assurance and safeguarding processes as an independent education provider." },
  { name: "ISO 9001:2015", id: "Quality Management", desc: "We are ISO 9001:2015 certified, demonstrating our commitment to consistent quality in all aspects of our training delivery and administration." },
];

const values = [
  { icon: "🎯", title: "Practical Impact", body: "We design every programme around real-world application. Theory serves practice — not the other way round." },
  { icon: "🌍", title: "Global Perspective", body: "Our faculty and delegate community bring international viewpoints that enrich every discussion and case study." },
  { icon: "🏅", title: "Quality Assurance", body: "From first enquiry to certificate presentation, our processes are ISO-certified and BAC-accredited." },
  { icon: "🤝", title: "Long-Term Relationships", body: "Over 60% of our business comes from repeat clients. We succeed when our delegates succeed." },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-brand-navy text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2">About Us</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">25 Years of Training Excellence</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Since 1998, Meralco Training has equipped more than 15,000 professionals with the skills and confidence to lead, manage and deliver at the highest level.
          </p>
        </div>
      </div>

      {/* Our story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Our Story</p>
            <h2 className="text-2xl font-bold text-brand-navy mb-4">Built on a Simple Belief</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Meralco Training was founded in London in 1998 by a group of senior management consultants who believed that professional development should be practical, immediately applicable and genuinely transformative — not just a box-ticking exercise.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We began with a handful of leadership programmes and a small cohort of delegates from the City of London. Today, we deliver more than 50 courses across three continents, working with organisations from FTSE 100 companies to government ministries and sovereign wealth funds.
            </p>
            <p className="text-gray-600 leading-relaxed">
              What has not changed in 25 years is our commitment to small class sizes, expert practitioners, and measurable outcomes for every delegate who walks through our doors.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "1998", l: "Founded in London" },
              { v: "15,000+", l: "Professionals Trained" },
              { v: "50+", l: "Expert Courses" },
              { v: "98%", l: "Satisfaction Rate" },
            ].map((s) => (
              <div key={s.l} className="bg-brand-light border border-brand-border rounded-2xl p-5 text-center">
                <div className="text-3xl font-extrabold text-brand-navy">{s.v}</div>
                <div className="text-xs text-gray-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-light py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">What We Stand For</p>
            <h2 className="text-2xl font-bold text-brand-navy">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-brand-border shadow-card">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-brand-navy mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-14 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Where We Operate</p>
          <h2 className="text-2xl font-bold text-brand-navy">Global Training Locations</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {cities.map((city) => (
            <Link
              key={city.id}
              href={`/cities/${city.slug}`}
              className="group border-2 border-brand-border rounded-2xl p-6 hover:border-brand-blue hover:shadow-card-hover transition-all"
            >
              <svg className="w-8 h-8 text-brand-gold mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <h3 className="font-bold text-brand-navy text-lg group-hover:text-brand-blue mb-1">{city.name}</h3>
              <p className="text-sm text-gray-400 mb-3">{city.country}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{city.description}</p>
              <p className="text-brand-blue text-xs font-semibold mt-4 group-hover:underline">View {city.name} courses →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-brand-navy py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2">Meet the Team</p>
            <h2 className="text-2xl font-bold text-white">Our Leadership</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member) => (
              <div key={member.name} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy font-extrabold text-xl mx-auto mb-3">
                  {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <h3 className="font-bold text-white text-sm">{member.name}</h3>
                <p className="text-brand-gold text-xs mt-0.5 mb-2">{member.title}</p>
                <p className="text-white/60 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section id="accreditations" className="py-14 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">Quality & Standards</p>
          <h2 className="text-2xl font-bold text-brand-navy">Our Accreditations</h2>
        </div>
        <div className="space-y-4">
          {accreditations.map((a) => (
            <div key={a.name} className="border border-brand-border rounded-xl p-5 flex items-start gap-5">
              <div className="shrink-0 border-2 border-brand-blue/30 rounded-lg px-3 py-2 text-center min-w-[90px]">
                <p className="text-xs font-bold text-brand-navy leading-tight">{a.name.split("–")[0].split("-")[0].trim()}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{a.id}</p>
              </div>
              <div>
                <h3 className="font-bold text-brand-navy mb-1">{a.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-brand-light border-t border-brand-border py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Ready to Get Started?</h2>
        <p className="text-gray-500 mb-6 max-w-xl mx-auto text-sm">Browse our full course catalogue or get in touch to discuss your training requirements.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/courses" className="bg-brand-blue text-white font-bold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-colors">Browse Courses</Link>
          <Link href="/enquiry" className="border-2 border-brand-blue text-brand-blue font-bold px-8 py-3.5 rounded-xl hover:bg-brand-blue hover:text-white transition-colors">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
