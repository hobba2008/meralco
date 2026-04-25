import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const governanceElements = [
  {
    title: 'Governance framework design',
    desc: 'Designing proportionate governance structures — boards, committees, reporting lines, accountability and assurance — appropriate for the scale and risk of the initiative.',
  },
  {
    title: 'Decision rights and authority',
    desc: 'Clarifying who has the authority to decide what, when escalation is required, and how decisions are documented and communicated.',
  },
  {
    title: 'Project board effectiveness',
    desc: 'Assessing whether project boards and steering groups are functioning as governance bodies — not just passive recipients of status reports.',
  },
  {
    title: 'Assurance gateway design',
    desc: 'Designing review points, gateway criteria and assurance processes that give leadership confidence about delivery readiness at key decision points.',
  },
  {
    title: 'Roles and accountability',
    desc: 'Defining the roles of project sponsors, senior responsible owners, project managers, board members and assurance reviewers with clarity about responsibilities.',
  },
  {
    title: 'Reporting and transparency',
    desc: 'Designing reporting frameworks that provide meaningful information for governance — not volume for the sake of it.',
  },
]

const principles = [
  {
    label: 'Proportionate',
    desc: 'Governance should be appropriate to the scale and complexity of the work — not one-size-fits-all.',
  },
  {
    label: 'Active',
    desc: 'Good governance enables action. It should reduce ambiguity, improve decision speed and give people the confidence to escalate.',
  },
  {
    label: 'Accountable',
    desc: 'Clear ownership and clear consequences. Every initiative needs someone who is genuinely responsible for its success.',
  },
  {
    label: 'Transparent',
    desc: 'Governance arrangements should be visible, understood and documented — not informal or assumed.',
  },
]

export default function ProjectGovernance() {
  return (
    <>
      <PageHero
        label="Service"
        title="Project Governance"
        subtitle="Designing governance that enables confident delivery — not governance that adds burden without adding value."
        breadcrumbs={[
          { label: 'What We Do', href: '/what-we-do' },
          { label: 'Project Governance' },
        ]}
      />

      {/* Framing */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <div>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Our Perspective</span>
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-5">
                Governance is not overhead. It is how delivery stays on track.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Poor governance is one of the most consistent drivers of project failure. When accountability is unclear, decisions are slow, escalation is feared, and project boards become status reporting forums — delivery suffers. Benefits are lost. Costs escalate. Confidence erodes.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Meral Consulting designs and reviews governance arrangements for complex strategic initiatives. We work with leadership teams, project boards, programme offices and initiative owners to ensure governance is fit for purpose — clear in its authority, active in its oversight and proportionate to the work.
              </p>
              <Link to="/contact" className="btn-primary">
                Talk to us about governance
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Principles */}
            <div className="grid grid-cols-2 gap-4">
              {principles.map(p => (
                <div key={p.label} className="bg-cream-100 border-t-2 border-gold-500 p-5">
                  <h3 className="text-navy-900 font-bold text-base mb-2">{p.label}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-cream-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">What We Do</span>
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-10">
            Governance support across the project lifecycle
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {governanceElements.map(el => (
              <div key={el.title} className="bg-white border-l-4 border-gold-500 p-6 shadow-sm">
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle2 size={16} className="text-gold-500 mt-0.5 shrink-0" />
                  <h3 className="text-navy-900 font-semibold text-sm leading-snug">{el.title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed pl-7">{el.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board effectiveness */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #162D54 1px, transparent 1px), linear-gradient(to bottom, #162D54 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Project Board Development</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-5">
              From reporting forum to active governance body
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Project boards frequently underperform because members are unclear about their role, meetings focus on status rather than decision-making, and the information presented does not support effective governance. Meral Consulting works with project boards to shift the dynamic — improving the quality of information, the clarity of decisions and the effectiveness of oversight.
            </p>
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { label: 'Board effectiveness review', desc: 'Structured assessment of how well the board is functioning as a governance body.' },
                { label: 'Meeting design', desc: 'Improving agendas, information packs and board dynamics for better decision-making.' },
                { label: 'Sponsor development', desc: 'Helping senior responsible owners understand and fulfil their governance responsibilities.' },
              ].map(item => (
                <div key={item.label} className="bg-navy-800/60 border border-navy-700 p-5">
                  <h3 className="text-gold-400 font-semibold text-sm mb-2">{item.label}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  )
}
