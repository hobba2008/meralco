import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const portfolioSteps = [
  { num: '01', title: 'Inventory', desc: 'Document and categorise all active and planned initiatives, programmes and projects.' },
  { num: '02', title: 'Assess', desc: 'Evaluate each initiative against strategic value, benefit potential, risk, complexity and resource demand.' },
  { num: '03', title: 'Prioritise', desc: 'Apply agreed criteria to rank and categorise initiatives — what to accelerate, continue, pause or stop.' },
  { num: '04', title: 'Govern', desc: 'Design portfolio governance arrangements — including reporting, oversight and portfolio-level decision-making.' },
  { num: '05', title: 'Sustain', desc: 'Build the ongoing disciplines for portfolio management, including regular reviews and rebalancing.' },
]

const benefitsWork = [
  {
    title: 'Benefits identification',
    desc: 'Working with sponsors and initiative owners to articulate what the project is expected to deliver and for whom.',
  },
  {
    title: 'Benefits mapping',
    desc: 'Creating structured maps that show how project outputs lead to organisational outcomes and strategic objectives.',
  },
  {
    title: 'Benefits ownership',
    desc: 'Assigning clear ownership for each benefit — establishing who is responsible for realisation and measurement.',
  },
  {
    title: 'Measurement and tracking',
    desc: 'Designing metrics, baselines and tracking mechanisms so benefits can be monitored through delivery and beyond.',
  },
  {
    title: 'Benefits realisation review',
    desc: 'Structured reviews to assess whether promised benefits are on track to be, or have been, realised.',
  },
  {
    title: 'Post-project evaluation',
    desc: 'Evaluating whether expected benefits were achieved and what lessons should be applied to future investment decisions.',
  },
]

export default function PortfolioAndBenefits() {
  return (
    <>
      <PageHero
        label="Service"
        title="Portfolio Prioritisation and Benefits"
        subtitle="Helping organisations decide what to invest in, what to govern and how to protect the value those investments are expected to create."
        breadcrumbs={[
          { label: 'What We Do', href: '/what-we-do' },
          { label: 'Portfolio and Benefits' },
        ]}
      />

      {/* Portfolio framing */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <div>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Portfolio Management</span>
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-5">
                Not everything can be a priority
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                When everything is urgent, nothing is prioritised. Organisations frequently accumulate more initiatives than their governance structures, resources and leadership attention can support. The result is fragmented delivery, stretched teams, slow decision-making and declining confidence that the portfolio is delivering strategic value.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Meral Consulting's portfolio prioritisation work helps leaders make deliberate choices about investment, attention and resources — based on strategic value, benefit potential, risk and organisational capacity.
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss your portfolio challenge
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Decision categories */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { action: 'Accelerate', color: 'bg-teal-600', desc: 'High strategic value, on track, well governed' },
                { action: 'Continue', color: 'bg-navy-700', desc: 'Strategic value confirmed, adequate progress' },
                { action: 'Pause', color: 'bg-amber-500', desc: 'Needs clarification, resource pressure or dependency' },
                { action: 'Stop', color: 'bg-slate-600', desc: 'Low strategic value, resource consumed without sufficient return' },
              ].map(cat => (
                <div key={cat.action} className="border border-cream-300 bg-cream-100 p-5">
                  <div className={`inline-block px-3 py-1 text-white text-xs font-bold tracking-wide mb-3 ${cat.color}`}>
                    {cat.action}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio process */}
      <section className="bg-cream-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Our Process</span>
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-10">
            Portfolio Prioritisation and Benefits Mapping
          </h2>
          <div className="flex flex-col md:flex-row gap-0">
            {portfolioSteps.map((step, i) => (
              <div key={step.num} className="flex-1 relative">
                <div className="bg-white border border-cream-300 p-6 h-full">
                  <span className="text-gold-500 text-sm font-bold block mb-3">{step.num}</span>
                  <h3 className="text-navy-900 font-bold text-base mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < portfolioSteps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 z-10 items-center justify-center w-6 h-6 bg-white border border-cream-300 rounded-full -translate-y-1/2">
                    <ArrowRight size={12} className="text-gold-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #162D54 1px, transparent 1px), linear-gradient(to bottom, #162D54 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Benefits Realisation</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Benefits are only valuable when they are realised
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-10 max-w-2xl">
            Most organisations identify benefits at the business case stage and then lose track of them during delivery. Meral Consulting helps build the disciplines, ownership structures and tracking mechanisms that ensure benefits are realised — not just claimed at approval.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefitsWork.map(item => (
              <div key={item.title} className="bg-navy-800/60 border border-navy-700 p-6">
                <h3 className="text-gold-400 font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  )
}
