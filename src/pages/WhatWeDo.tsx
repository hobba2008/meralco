import { Link } from 'react-router-dom'
import { ArrowRight, Target, LayoutGrid, Shield, TrendingUp, GraduationCap } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import FinalCTASection from '../components/sections/FinalCTASection'

const services = [
  {
    icon: Target,
    title: 'Strategy-to-Delivery Alignment',
    subtitle: 'Connecting strategic intent to operational delivery',
    description:
      'Many organisations struggle to translate strategy into clear, funded, governed and resourced delivery plans. Meral Consulting helps leadership teams build the connection between what the organisation wants to achieve and what is actually being worked on, by whom, for what purpose and with what expected benefit.',
    points: [
      'Strategy mapping to portfolio and programme level',
      'Benefits identification and alignment to strategic objectives',
      'Governance review of how strategy is translated to delivery',
      'Priority-setting and portfolio rationalisation',
      'KPI and outcome framework design',
    ],
    href: '/strategy-to-delivery',
    accent: 'border-gold-500',
    labelColor: 'text-gold-500',
  },
  {
    icon: LayoutGrid,
    title: 'Portfolio Prioritisation and Benefits',
    subtitle: 'Helping leaders make better investment decisions',
    description:
      'Effective portfolio management requires leaders to actively decide what is started, continued, paused or stopped. Meral Consulting supports this process through structured prioritisation frameworks, benefits mapping and portfolio governance — giving leaders the evidence and confidence to act decisively.',
    points: [
      'Portfolio assessment and health checks',
      'Benefits mapping and realisation frameworks',
      'Investment prioritisation criteria and decision tools',
      'Resource demand analysis and allocation support',
      'Portfolio reporting and governance design',
    ],
    href: '/portfolio-and-benefits',
    accent: 'border-teal-500',
    labelColor: 'text-teal-500',
  },
  {
    icon: Shield,
    title: 'Project Governance',
    subtitle: 'Governance that enables rather than obstructs delivery',
    description:
      'Project governance is not about bureaucracy. It is about clarity — who decides what, when and how. Meral Consulting designs governance arrangements that are proportionate, effective and appropriate for the complexity of the work, ensuring that projects and programmes have the oversight, decision-making and accountability they need.',
    points: [
      'Governance framework design and review',
      'Terms of reference for project boards and steering groups',
      'Decision rights and escalation pathway design',
      'Assurance gateway design and review support',
      'Project board effectiveness assessment',
    ],
    href: '/project-governance',
    accent: 'border-gold-500',
    labelColor: 'text-gold-500',
  },
  {
    icon: TrendingUp,
    title: 'Benefits Realisation',
    subtitle: 'Protecting the value that justifies investment',
    description:
      'Benefits are frequently identified in business cases but rarely tracked through delivery. Meral Consulting helps organisations build the disciplines, ownership and reporting mechanisms that ensure benefits are realised — not just claimed.',
    points: [
      'Benefits identification and benefits mapping',
      'Benefits ownership and accountability design',
      'Benefits tracking and reporting frameworks',
      'Benefits realisation reviews and assurance',
      'Post-implementation benefits evaluation',
    ],
    href: '/portfolio-and-benefits',
    accent: 'border-teal-500',
    labelColor: 'text-teal-500',
  },
  {
    icon: GraduationCap,
    title: 'Executive Delivery Capability',
    subtitle: 'Building the leadership capability to deliver complex work',
    description:
      'Delivery problems are often leadership problems — not technical ones. Meral Consulting works with senior leaders, project boards, PMOs and initiative owners to build the governance understanding, delivery judgment and practical capability that complex programmes demand.',
    points: [
      'Executive capability programmes for senior leaders',
      'Project board development and effectiveness',
      'PMO/P3O advisory and capability building',
      'Governance workshops and facilitated sessions',
      'Tailored development for initiative owners and sponsors',
    ],
    href: '/executive-capability',
    accent: 'border-gold-500',
    labelColor: 'text-gold-500',
  },
]

export default function WhatWeDo() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="What We Do"
        subtitle="Meral Consulting offers specialist advisory, governance design, portfolio support and executive capability development for organisations delivering complex projects and strategic initiatives."
        breadcrumbs={[{ label: 'What We Do' }]}
      />

      {/* Overview */}
      <section className="bg-cream-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Our Focus</span>
            </div>
            <h2 className="text-3xl font-bold text-navy-900 mb-5">
              We work where strategy meets delivery
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              Meral Consulting's work sits at the intersection of strategy, governance, project delivery and executive capability. We do not offer generic management consulting or broad transformation advisory. Our focus is specific: helping organisations improve how they define, govern and deliver the complex work that drives strategic change.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Our services are designed to be practically useful — not theoretical frameworks or dense methodology. Every engagement is structured around what your organisation needs to do differently, and what capability it needs to sustain improvement over time.
            </p>
          </div>
        </div>
      </section>

      {/* Service deep dives */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-14">
            {services.map((service, i) => {
              const Icon = service.icon
              const isReversed = i % 2 !== 0
              return (
                <article
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-start ${isReversed ? 'lg:[&>*:first-child]:order-2' : ''}`}
                >
                  {/* Content */}
                  <div>
                    <div className={`flex items-center gap-2 mb-4 ${service.labelColor}`}>
                      <Icon size={18} />
                      <span className="text-xs font-semibold tracking-widest uppercase">{service.subtitle}</span>
                    </div>
                    <h3 className={`text-3xl font-bold text-navy-900 mb-4 border-l-4 ${service.accent} pl-4`}>
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-base leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Link
                      to={service.href}
                      className="inline-flex items-center gap-2 text-navy-700 hover:text-gold-600 font-semibold text-sm transition-colors group"
                    >
                      Explore this service
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Points */}
                  <div className="bg-cream-100 p-7">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-5">What this includes</p>
                    <ul className="flex flex-col gap-3">
                      {service.points.map(point => (
                        <li key={point} className="flex items-start gap-3 text-slate-700 text-sm">
                          <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 shrink-0" />
                          {point}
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

      <FinalCTASection />
    </>
  )
}
