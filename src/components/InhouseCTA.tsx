import Link from "next/link";

export default function InhouseCTA() {
  return (
    <section className="bg-brand-blue py-14 px-4">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-white max-w-xl">
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2">Bespoke Corporate Training</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Bring the Training to Your Organisation</h2>
          <p className="text-white/80 leading-relaxed">
            Any of our open courses can be delivered privately at your premises or a venue of your choice — tailored to your industry, your team and your specific objectives. Ideal for groups of six or more delegates.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-white/80">
            {[
              "Fully customised content and case studies",
              "Flexible scheduling — including weekends",
              "Significant cost savings for groups",
              "Dedicated programme manager",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 shrink-0">
          <Link href="/in-house" className="bg-brand-gold text-brand-navy font-bold px-8 py-3.5 rounded-lg text-center hover:bg-yellow-400 transition-colors whitespace-nowrap">
            Find Out More
          </Link>
          <Link href="/enquiry?type=inhouse" className="border-2 border-white text-white font-semibold px-8 py-3.5 rounded-lg text-center hover:bg-white hover:text-brand-blue transition-colors whitespace-nowrap">
            Request a Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
