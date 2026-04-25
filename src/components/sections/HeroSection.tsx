import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import DeliveryFlowDiagram from '../ui/DeliveryFlowDiagram'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-navy-900 flex items-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, #162D54 1px, transparent 1px),
            linear-gradient(to bottom, #162D54 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial gradient glow — top left */}
      <div className="absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full bg-navy-600/20 blur-3xl pointer-events-none" />
      {/* Gold accent glow — right */}
      <div className="absolute top-1/3 -right-48 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left — copy */}
        <div>
          {/* Label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase">
              Strategy · Governance · Delivery
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none mb-6">
            Defined.<br />
            <span className="text-gold-400">Governed.</span><br />
            Delivered.
          </h1>

          {/* Subheading */}
          <p className="text-slate-300 text-lg leading-relaxed mb-4 max-w-lg">
            Meral Consulting helps organisations connect strategy to delivery through stronger governance, clearer priorities, better project oversight and executive delivery capability.
          </p>

          {/* Supporting line */}
          <p className="text-slate-500 text-base leading-relaxed mb-10 max-w-lg">
            We work with leaders, project boards, PMOs and delivery teams to define outcomes, align portfolios, protect benefits and improve delivery confidence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="btn-primary"
              aria-label="Discuss your delivery challenge with Meral Consulting"
            >
              Discuss your delivery challenge
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/what-we-do"
              className="btn-secondary"
              aria-label="Explore Meral Consulting services"
            >
              Explore our services
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 pt-8 border-t border-navy-800 grid grid-cols-3 gap-6">
            {[
              { value: 'Governance', label: 'Led approach' },
              { value: 'Evidence', label: 'Informed practice' },
              { value: 'Delivery', label: 'Focused outcomes' },
            ].map(item => (
              <div key={item.value}>
                <div className="text-gold-400 text-sm font-bold mb-0.5">{item.value}</div>
                <div className="text-slate-500 text-xs">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — abstract delivery flow diagram */}
        <div className="relative">
          {/* Subtle container border */}
          <div className="absolute inset-0 border border-navy-700/60 rounded-sm pointer-events-none z-10" />
          {/* Corner accents */}
          <div className="absolute -top-px -left-px w-8 h-8 border-t-2 border-l-2 border-gold-500/60 rounded-sm pointer-events-none z-10" />
          <div className="absolute -bottom-px -right-px w-8 h-8 border-b-2 border-r-2 border-teal-500/60 rounded-sm pointer-events-none z-10" />

          <div className="rounded-sm overflow-hidden">
            <DeliveryFlowDiagram />
          </div>

          {/* Label below */}
          <p className="text-center text-slate-600 text-xs mt-3 tracking-wide uppercase">
            Strategy → Portfolio → Governance → Delivery → Benefits
          </p>
        </div>

      </div>
    </section>
  )
}
