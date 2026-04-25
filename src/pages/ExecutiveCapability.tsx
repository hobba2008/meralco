import { Link } from 'react-router-dom'
import { ArrowRight, Users, Shield, BarChart3, GraduationCap } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const programmes = [
  {
    icon: Shield,
    title: 'Executive Governance for Strategic Initiatives',
    audience: 'Senior leaders, project board members, initiative sponsors',
    description:
      'A structured programme for senior leaders and project board members who are responsible for governing complex strategic work. This programme develops the governance judgment, challenge skills and oversight capability that active governance bodies require.',
    outcomes: [
      'Understand the role and responsibilities of project boards and sponsors',
      'Develop skills in scrutinising delivery information and risk',
      'Improve decision-making quality and confidence in governance forums',
      'Design and operate effective governance arrangements',
    ],
  },
  {
    icon: BarChart3,
    title: 'Portfolio Leadership Programme',
    audience: 'Portfolio directors, PMO leaders, transformation directors',
    description:
      'Designed for leaders responsible for managing and governing delivery portfolios. Covers portfolio thinking, prioritisation methods, benefits management, resource governance and portfolio-level reporting.',
    outcomes: [
      'Apply portfolio thinking to complex organisational delivery environments',
      'Lead portfolio prioritisation and rationalisation processes',
      'Build and sustain portfolio governance arrangements',
      'Develop portfolio reporting that informs rather than overwhelms',
    ],
  },
  {
    icon: Users,
    title: 'PMO Capability Development',
    audience: 'PMO managers, P3O practitioners, delivery assurance professionals',
    description:
      'A practical programme for PMO professionals who want to develop their advisory, governance and portfolio management capability. Combines methodology grounding with practical delivery experience.',
    outcomes: [
      'Strengthen governance design and assurance capability',
      'Improve PMO advisory and challenge functions',
      'Develop reporting and analytics capability for portfolio governance',
      'Build stakeholder management and leadership support skills',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Initiative Owner Development',
    audience: 'Initiative owners, programme directors, senior project sponsors',
    description:
      'For individuals who own complex strategic initiatives and are responsible for their governance and delivery. Develops the practical skills to lead, govern and communicate complex delivery work at senior level.',
    outcomes: [
      'Clarify the accountability and responsibilities of initiative ownership',
      'Build capability in governance, benefit management and risk oversight',
      'Develop skills in stakeholder communication and executive reporting',
      'Improve delivery confidence and organisational credibility',
    ],
  },
]

export default function ExecutiveCapability() {
  return (
    <>
      <PageHero
        label="Service"
        title="Executive Delivery Capability"
        subtitle="Developing the leadership capability to govern, oversee and deliver complex projects and strategic initiatives."
        breadcrumbs={[
          { label: 'What We Do', href: '/what-we-do' },
          { label: 'Executive Capability' },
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
                Delivery problems are often leadership problems
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                When projects fail or underperform, the cause is rarely a lack of process documentation. More often, the problems trace back to unclear ownership, passive governance, leaders who do not understand their delivery responsibilities, and project boards that lack the confidence to challenge and decide.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Meral Consulting's executive capability work is designed to address this directly — not through generic management training, but through focused, practically grounded development that is rooted in project delivery, governance and portfolio management reality.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Our programmes are aimed at the people who govern and lead delivery, not just those who manage it operationally.
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss capability development
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Differentiators */}
            <div className="bg-cream-100 p-8">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
                What makes our approach different
              </p>
              <ul className="flex flex-col gap-5">
                {[
                  { title: 'Governance-rooted', desc: 'Our programmes are built on delivery governance and portfolio management expertise — not generic leadership competency frameworks.' },
                  { title: 'Practically grounded', desc: 'Content is drawn from real delivery environments, real governance failures and real organisational challenges.' },
                  { title: 'Executive-appropriate', desc: 'Designed for people with significant organisational responsibilities — not classroom-style instruction pitched at practitioners.' },
                  { title: 'Capability transfer', desc: 'We aim to leave organisations with improved internal capability, not dependency on our continued involvement.' },
                ].map(d => (
                  <li key={d.title} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 shrink-0" />
                    <div>
                      <span className="text-navy-900 font-semibold text-sm">{d.title}: </span>
                      <span className="text-slate-600 text-sm leading-relaxed">{d.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="bg-cream-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Our Programmes</span>
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-10">
            Structured capability development for delivery leaders
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {programmes.map(prog => {
              const Icon = prog.icon
              return (
                <article key={prog.title} className="bg-white border-t-4 border-gold-500 shadow-sm p-8 flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gold-500/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-1">
                        {prog.audience}
                      </p>
                      <h3 className="text-navy-900 font-bold text-lg leading-snug">{prog.title}</h3>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{prog.description}</p>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Learning outcomes</p>
                    <ul className="flex flex-col gap-2">
                      {prog.outcomes.map(o => (
                        <li key={o} className="flex items-start gap-2.5 text-slate-600 text-sm">
                          <div className="w-1 h-1 bg-gold-500 rounded-full mt-2 shrink-0" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Delivery formats */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #162D54 1px, transparent 1px), linear-gradient(to bottom, #162D54 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Delivery Formats</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-10">
            Flexible delivery to suit your organisation
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Structured programmes', desc: 'Multi-session programmes designed for cohorts of senior leaders or board members.' },
              { title: 'Executive workshops', desc: 'Focused one- or two-day workshops on specific governance or delivery topics.' },
              { title: 'Facilitated sessions', desc: 'Board or leadership team sessions facilitating governance design, prioritisation or reflection.' },
              { title: 'Advisory and coaching', desc: 'Ongoing advisory support for individual leaders or initiative owners on complex delivery challenges.' },
            ].map(f => (
              <div key={f.title} className="bg-navy-800/60 border border-navy-700 p-6">
                <h3 className="text-gold-400 font-semibold text-sm mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  )
}
