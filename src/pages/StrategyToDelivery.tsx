import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const symptoms = [
  'Too many initiatives running simultaneously with no clear prioritisation',
  'Uncertainty about whether current projects deliver strategic objectives',
  'Strategy documents that are disconnected from programme and project plans',
  'KPIs and benefits that cannot be tracked back to specific initiatives',
  'Leadership teams unable to articulate the delivery portfolio clearly',
  'Resources spread too thin with no basis for prioritisation decisions',
]

const deliverables = [
  {
    title: 'Strategy-delivery mapping',
    desc: 'A visual and documented alignment between strategic objectives, investment portfolios and active projects.',
  },
  {
    title: 'Benefits alignment review',
    desc: 'Assessment of how well expected benefits connect to strategic outcomes and whether they are measurable.',
  },
  {
    title: 'Portfolio rationalisation recommendations',
    desc: 'Structured advice on what to continue, accelerate, pause or stop based on strategic value and capacity.',
  },
  {
    title: 'Governance adequacy assessment',
    desc: 'Review of whether current governance arrangements are appropriate for the scale and complexity of delivery.',
  },
  {
    title: 'Prioritisation framework',
    desc: 'A practical decision tool for evaluating and ranking competing initiatives.',
  },
]

export default function StrategyToDelivery() {
  return (
    <>
      <PageHero
        label="Service"
        title="Strategy-to-Delivery Alignment"
        subtitle="Closing the gap between what your organisation intends to achieve and what is actually being delivered."
        breadcrumbs={[
          { label: 'What We Do', href: '/what-we-do' },
          { label: 'Strategy-to-Delivery' },
        ]}
      />

      {/* What this is */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
            <div>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">The Challenge</span>
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-5">
                When strategy and delivery become disconnected
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Most organisations have strategies. Most organisations run projects. But the connection between the two is often weaker than leaders realise. Projects accumulate. Priorities multiply. Resources thin out. And the question of whether any given initiative actually delivers strategic value becomes increasingly difficult to answer.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Meral Consulting's Strategy-to-Delivery Alignment Review provides a structured examination of how well your organisation's strategy is being translated into governed, resourced and benefit-tracked delivery. It identifies the alignment gaps, capability shortfalls and governance weaknesses that are limiting delivery confidence.
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss your situation
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Symptoms */}
            <div>
              <div className="bg-cream-100 p-8">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
                  This may be useful if your organisation is experiencing…
                </p>
                <ul className="flex flex-col gap-4">
                  {symptoms.map(s => (
                    <li key={s} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-cream-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">What We Produce</span>
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-10">
            Structured outputs, not just observations
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map(d => (
              <div key={d.title} className="bg-white border-l-4 border-gold-500 p-6 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <h3 className="text-navy-900 font-semibold text-base leading-snug">{d.title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #162D54 1px, transparent 1px), linear-gradient(to bottom, #162D54 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">How It Works</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-10">
            A structured review, not an open-ended investigation
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: '01', phase: 'Scope and brief', desc: 'We agree the scope, access requirements, key questions and review approach with your leadership team.' },
              { num: '02', phase: 'Review and analysis', desc: 'We examine strategy documents, programme plans, benefits cases, governance arrangements and reporting — and conduct structured interviews with key stakeholders.' },
              { num: '03', phase: 'Findings and recommendations', desc: 'We present structured findings, alignment gap analysis and prioritised recommendations in a format suitable for leadership and board discussion.' },
            ].map(p => (
              <div key={p.num} className="bg-navy-800/60 border border-navy-700 p-7">
                <span className="text-gold-400 text-sm font-bold block mb-3">{p.num}</span>
                <h3 className="text-white font-semibold text-lg mb-3">{p.phase}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  )
}
