import { Link } from 'react-router-dom'
import { ArrowRight, GitMerge, PieChart, Users } from 'lucide-react'

const offers = [
  {
    icon: GitMerge,
    label: 'Service 01',
    title: 'Strategy-to-Delivery Alignment Review',
    description:
      'A structured review of how well your organisation\'s strategy is translated into projects, programmes, governance, benefits, KPIs and resources.',
    context:
      'Useful when there are too many initiatives, unclear ownership, weak alignment between strategy and projects, or uncertainty about whether current work will deliver strategic value.',
    href: '/strategy-to-delivery',
    accent: 'border-gold-500',
    iconBg: 'bg-gold-500/10',
    iconColor: 'text-gold-500',
  },
  {
    icon: PieChart,
    label: 'Service 02',
    title: 'Portfolio Prioritisation and Benefits Mapping',
    description:
      'A practical process to help leaders assess, prioritise and govern initiatives based on strategic value, benefits, risk, complexity and resource demand.',
    context:
      'Useful when leadership teams need to decide what to stop, pause, continue or accelerate.',
    href: '/portfolio-and-benefits',
    accent: 'border-teal-500',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-teal-400',
  },
  {
    icon: Users,
    label: 'Service 03',
    title: 'Executive Governance for Strategic Initiatives',
    description:
      'A capability-building programme for senior leaders, project boards and initiative owners responsible for governing complex strategic work.',
    context:
      'Useful when steering groups and project boards need to move beyond passive reporting and become active governance bodies.',
    href: '/executive-capability',
    accent: 'border-gold-500',
    iconBg: 'bg-gold-500/10',
    iconColor: 'text-gold-500',
  },
]

export default function FlagshipOffersSection() {
  return (
    <section className="bg-cream-200 py-24 lg:py-28" aria-labelledby="offers-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Flagship Offers</span>
          </div>
          <h2 id="offers-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight">
            Practical support for complex delivery challenges
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map(offer => {
            const Icon = offer.icon
            return (
              <article
                key={offer.title}
                className={`bg-white border-t-4 ${offer.accent} shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col`}
              >
                <div className="p-8 flex flex-col gap-5 flex-1">
                  {/* Icon + Label */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 ${offer.iconBg} flex items-center justify-center`}>
                      <Icon size={22} className={offer.iconColor} />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 tracking-widest uppercase">{offer.label}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-navy-900 font-bold text-xl leading-snug">
                    {offer.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed flex-1">
                    {offer.description}
                  </p>

                  {/* Context box */}
                  <div className="border-l-2 border-slate-200 pl-4 py-1">
                    <p className="text-slate-500 text-xs leading-relaxed italic">
                      {offer.context}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="border-t border-slate-100 px-8 py-4">
                  <Link
                    to={offer.href}
                    className="inline-flex items-center gap-2 text-navy-700 hover:text-gold-600 text-sm font-semibold transition-colors duration-150 group"
                  >
                    Learn more
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-150" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
