import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function FinalCTASection() {
  return (
    <section className="bg-navy-900 py-24 lg:py-28 relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #162D54 1px, transparent 1px),
            linear-gradient(to bottom, #162D54 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Gold horizontal accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-8 h-px bg-gold-500" />
          <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase">Get in Touch</span>
          <div className="w-8 h-px bg-gold-500" />
        </div>

        {/* Heading */}
        <h2 id="cta-heading" className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
          Have a strategic initiative that needs stronger delivery confidence?
        </h2>

        {/* Copy */}
        <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Let's have a conversation about how Meral Consulting can help your organisation connect strategy, governance and delivery for better outcomes.
        </p>

        {/* CTA */}
        <Link
          to="/contact"
          className="btn-primary text-base px-8 py-4"
          aria-label="Contact Meral Consulting to start a conversation"
        >
          Start a conversation
          <ArrowRight size={18} />
        </Link>

        {/* Supporting context */}
        <p className="text-slate-600 text-sm mt-6">
          No commitment required. We'll listen first and assess how we can genuinely help.
        </p>
      </div>
    </section>
  )
}
