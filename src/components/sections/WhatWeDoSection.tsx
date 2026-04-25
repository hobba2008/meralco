import { Target, LayoutGrid, Shield, TrendingUp, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

const capabilities = [
  {
    icon: Target,
    title: 'Define strategic outcomes',
    description:
      'Clarify what must be delivered, why it matters, who owns it and how success will be measured.',
    href: '/strategy-to-delivery',
  },
  {
    icon: LayoutGrid,
    title: 'Prioritise portfolios',
    description:
      'Support leaders in deciding which projects and initiatives deserve attention, investment, resources and governance focus.',
    href: '/portfolio-and-benefits',
  },
  {
    icon: Shield,
    title: 'Govern strategic initiatives',
    description:
      'Design governance arrangements that clarify roles, decision rights, escalation routes, assurance points and accountability.',
    href: '/project-governance',
  },
  {
    icon: TrendingUp,
    title: 'Protect benefits',
    description:
      'Help organisations identify, map, track and protect the benefits that justify investment in projects and programmes.',
    href: '/portfolio-and-benefits',
  },
  {
    icon: GraduationCap,
    title: 'Build executive delivery capability',
    description:
      'Develop the capability of leaders, project boards, initiative owners and PMOs to govern and deliver complex work.',
    href: '/executive-capability',
  },
]

export default function WhatWeDoSection() {
  return (
    <section className="bg-white py-24 lg:py-28" aria-labelledby="whatwedo-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">What We Help Clients Do</span>
          </div>
          <h2 id="whatwedo-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight">
            From strategic intent to delivered outcomes
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {capabilities.map(cap => {
            const Icon = cap.icon
            return (
              <Link
                key={cap.title}
                to={cap.href}
                className="group gold-border-card p-6 flex flex-col gap-4 hover:border-gold-400 transition-all duration-300"
                aria-label={`Learn more about ${cap.title}`}
              >
                {/* Icon */}
                <div className="w-10 h-10 bg-navy-900 flex items-center justify-center shrink-0 group-hover:bg-navy-800 transition-colors">
                  <Icon size={18} className="text-gold-400" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-navy-900 font-semibold text-base mb-2 group-hover:text-navy-700 transition-colors leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{cap.description}</p>
                </div>

                {/* Arrow indicator */}
                <div className="flex items-center gap-1.5 text-gold-500 text-xs font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span>Learn more</span>
                  <span>→</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
