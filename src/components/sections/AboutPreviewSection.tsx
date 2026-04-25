import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function AboutPreviewSection() {
  return (
    <section className="bg-white py-24 lg:py-28" aria-labelledby="about-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left — visual block */}
          <div className="relative">
            {/* Abstract nested box visual */}
            <div className="relative aspect-square max-w-md">
              {/* Outer frame */}
              <div className="absolute inset-0 border border-navy-200 rounded-sm" />
              {/* Middle frame */}
              <div className="absolute inset-8 border border-navy-300 rounded-sm bg-cream-100" />
              {/* Inner panel */}
              <div className="absolute inset-16 bg-navy-900 rounded-sm flex flex-col items-center justify-center p-8 text-center">
                <div className="w-px h-8 bg-gold-500/60 mb-4" />
                <p className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">Core Positioning</p>
                <p className="text-white text-sm font-medium leading-relaxed">
                  Strategy · Governance · Delivery · Capability
                </p>
                <div className="w-px h-8 bg-gold-500/60 mt-4" />
              </div>

              {/* Corner labels */}
              <div className="absolute top-2 left-3 text-navy-300 text-xs font-mono">Strategy</div>
              <div className="absolute top-2 right-3 text-navy-300 text-xs font-mono">Governance</div>
              <div className="absolute bottom-2 left-3 text-navy-300 text-xs font-mono">Delivery</div>
              <div className="absolute bottom-2 right-3 text-navy-300 text-xs font-mono">Capability</div>

              {/* Gold accent dot */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-gold-500 rounded-full -translate-x-1 -translate-y-1" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-teal-500 rounded-full translate-x-1 translate-y-1" />
            </div>
          </div>

          {/* Right — copy */}
          <div>
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">About the Firm</span>
            </div>
            <h2 id="about-preview-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight mb-6">
              A specialist consultancy for strategy-to-delivery challenges
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-5">
              Meral Consulting helps organisations define, govern and deliver complex projects, programmes and strategic initiatives. We work at the intersection of strategy, governance, project delivery and executive capability.
            </p>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Our approach brings together project management expertise, portfolio thinking, benefits realisation, governance design and practical capability building — creating sustainable improvement in how organisations deliver complex work.
            </p>

            <Link
              to="/about"
              className="btn-outline-navy"
            >
              About Meral Consulting
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
