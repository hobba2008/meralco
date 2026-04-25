import { Shield, BarChart2, Target, GraduationCap } from 'lucide-react'

const proofPoints = [
  {
    icon: Shield,
    title: 'Governance-led',
    description: 'Strong frameworks and decision-making that enable confident delivery across complex organisational environments.',
    accent: 'border-gold-500',
    iconBg: 'bg-gold-500/10',
    iconColor: 'text-gold-500',
  },
  {
    icon: BarChart2,
    title: 'Evidence-informed',
    description: 'Data, insight and evidence shape better choices and outcomes, grounding recommendations in what the delivery reality shows.',
    accent: 'border-teal-500',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-teal-400',
  },
  {
    icon: Target,
    title: 'Delivery-focused',
    description: 'Hands-on support that improves execution and realises value — not reports that sit on shelves.',
    accent: 'border-gold-500',
    iconBg: 'bg-gold-500/10',
    iconColor: 'text-gold-500',
  },
  {
    icon: GraduationCap,
    title: 'Executive capability',
    description: 'Building leadership capability for sustained delivery success — so organisations improve for the long term, not just the immediate engagement.',
    accent: 'border-teal-500',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-teal-400',
  },
]

export default function WhyMeralSection() {
  return (
    <section className="bg-cream-100 py-24 lg:py-28" aria-labelledby="why-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Why Meral Consulting</span>
          </div>
          <h2 id="why-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight mb-6">
            Project delivery insight with executive-level understanding
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Meral Consulting combines project management expertise, governance thinking, executive education capability and practical consultancy methods. We understand that delivery problems are rarely only technical. They often involve unclear priorities, weak ownership, fragmented governance, competing stakeholder interests, poor reporting, leadership misalignment and capability gaps.
          </p>
        </div>

        {/* Proof points */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {proofPoints.map(point => {
            const Icon = point.icon
            return (
              <div
                key={point.title}
                className={`bg-white border-t-4 ${point.accent} p-7 flex flex-col gap-5`}
              >
                <div className={`w-11 h-11 ${point.iconBg} flex items-center justify-center`}>
                  <Icon size={20} className={point.iconColor} />
                </div>
                <div>
                  <h3 className="text-navy-900 font-bold text-lg mb-2">{point.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{point.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
