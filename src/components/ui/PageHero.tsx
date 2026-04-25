import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeroProps {
  label: string
  title: string
  subtitle?: string
  breadcrumbs?: Breadcrumb[]
}

export default function PageHero({ label, title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-navy-900 pt-32 pb-16 relative overflow-hidden">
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
      {/* Accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {breadcrumbs && (
          <nav className="flex items-center gap-2 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-slate-600" />
                {crumb.href ? (
                  <Link to={crumb.href} className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-400 text-xs">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-gold-500" />
          <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase">{label}</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight max-w-3xl mb-4">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
