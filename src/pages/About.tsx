import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const values = [
  {
    title: 'Clarity before complexity',
    desc: 'We believe that most delivery problems are clarity problems. Our first priority in any engagement is to establish shared clarity about outcomes, accountability, priorities and governance — before offering solutions.',
  },
  {
    title: 'Substance over style',
    desc: 'We focus on what will genuinely improve delivery confidence and organisational capability, not what looks impressive in a presentation. Our work is designed to be useful, not just credible.',
  },
  {
    title: 'Proportionate and practical',
    desc: 'Governance should be proportionate. Advice should be applicable. We do not propose frameworks that organisations cannot use, or processes that create burden without adding value.',
  },
  {
    title: 'Capability transfer',
    desc: 'The goal of our engagement is not dependency. We aim to leave organisations with improved internal capability — better governance, clearer processes, stronger leadership skills and more confident delivery teams.',
  },
]

const expertise = [
  'Project and programme delivery governance',
  'Portfolio management and prioritisation',
  'Benefits identification, mapping and realisation',
  'Assurance frameworks and gateway review design',
  'PMO/P3O advisory and development',
  'Executive capability for delivery and governance',
  'Strategy-to-delivery alignment and review',
  'Project board effectiveness and development',
]

export default function About() {
  return (
    <>
      <PageHero
        label="About the Firm"
        title="A specialist consultancy for strategy-to-delivery challenges"
        subtitle="Meral Consulting works at the intersection of strategy, governance, project delivery and executive capability."
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Identity */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <div>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Who We Are</span>
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-5">
                Meral Consulting
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Meral Consulting is a specialist project delivery, governance and executive capability consultancy. We help organisations define, govern and deliver complex projects, programmes and strategic initiatives.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                Our focus is specific and deliberate: we work at the point where strategy meets delivery — helping organisations build the governance, prioritisation discipline and leadership capability that complex work demands.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                We are not a broad management consultancy. We do not offer generic strategy advice, technology implementation or operational process redesign. Our expertise is in the governance and delivery of complex work, and the executive capability that makes that delivery possible.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-px bg-gold-500" />
                <span className="text-gold-600 font-semibold text-sm italic">Defined. Governed. Delivered.</span>
              </div>
            </div>

            {/* Expertise areas */}
            <div className="bg-cream-100 p-8">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">Areas of expertise</p>
              <ul className="grid grid-cols-1 gap-2.5">
                {expertise.map(e => (
                  <li key={e} className="flex items-center gap-3 text-slate-700 text-sm">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What sets us apart */}
      <section className="bg-cream-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Our Approach</span>
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            How we approach our work
          </h2>
          <p className="text-slate-600 text-base leading-relaxed mb-10 max-w-2xl">
            We combine project management expertise, governance thinking, executive education capability and practical consultancy methods. We understand that delivery problems are rarely only technical.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(v => (
              <div key={v.title} className="bg-white border-l-4 border-gold-500 p-7 shadow-sm">
                <h3 className="text-navy-900 font-bold text-lg mb-3">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #162D54 1px, transparent 1px), linear-gradient(to bottom, #162D54 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Our Clients</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-5">
                Organisations with complex delivery challenges
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-4">
                We work with public, semi-public and private organisations where delivery complexity is high — multiple stakeholders, significant investment, public accountability, cross-functional teams or ambitious transformation agendas.
              </p>
              <p className="text-slate-400 text-base leading-relaxed mb-6">
                Our clients include government departments, regulators, infrastructure bodies, financial institutions, higher education organisations, energy and utilities organisations, and large private enterprises.
              </p>
              <Link to="/contact" className="btn-primary">
                Talk to us
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                'Government and public sector',
                'Regulators and semi-government',
                'Infrastructure and construction',
                'Energy and utilities',
                'Financial services',
                'Higher education and research',
                'Transformation offices and PMOs',
                'Large private organisations',
              ].map(sector => (
                <div key={sector} className="bg-navy-800/60 border border-navy-700 px-4 py-3">
                  <p className="text-slate-300 text-sm">{sector}</p>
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
