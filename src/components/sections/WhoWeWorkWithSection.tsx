import { Building2, Shield, Construction, Zap, Landmark, GraduationCap, BarChart3, Briefcase } from 'lucide-react'

const sectors = [
  { icon: Building2, label: 'Government and public sector' },
  { icon: Shield, label: 'Regulators and semi-government entities' },
  { icon: Construction, label: 'Infrastructure and construction' },
  { icon: Zap, label: 'Energy and utilities' },
  { icon: Landmark, label: 'Financial services' },
  { icon: GraduationCap, label: 'Higher education and research' },
  { icon: BarChart3, label: 'Transformation offices and PMOs' },
  { icon: Briefcase, label: 'Large private organisations and family businesses' },
]

export default function WhoWeWorkWithSection() {
  return (
    <section className="bg-white py-24 lg:py-28" aria-labelledby="sectors-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left — copy */}
          <div>
            <div className="section-label">
              <div className="section-label-line" />
              <span className="section-label-text">Who We Work With</span>
            </div>
            <h2 id="sectors-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight mb-6">
              Who we work with
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              Meral Consulting works with public, semi-public and private organisations that need stronger strategy execution, governance and delivery capability.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              We are particularly suited to organisations with complex projects, multiple stakeholders, cross-functional delivery challenges, public accountability, resource pressures or ambitious transformation agendas.
            </p>

            {/* Qualifying indicators */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                'Complex programmes',
                'Multiple stakeholders',
                'Regulatory accountability',
                'Cross-functional delivery',
                'Ambitious transformation',
                'Resource pressure',
              ].map(tag => (
                <div key={tag} className="flex items-center gap-2 text-slate-600 text-sm">
                  <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Right — sector grid */}
          <div>
            <div className="grid grid-cols-2 gap-3">
              {sectors.map((sector, i) => {
                const Icon = sector.icon
                return (
                  <div
                    key={sector.label}
                    className={`bg-cream-100 border border-cream-300 p-5 flex flex-col gap-3 hover:border-gold-400/60 hover:bg-cream-50 transition-all duration-200 ${
                      i === sectors.length - 1 && sectors.length % 2 !== 0 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="w-9 h-9 bg-navy-900 flex items-center justify-center">
                      <Icon size={16} className="text-gold-400" />
                    </div>
                    <p className="text-navy-900 text-sm font-medium leading-snug">
                      {sector.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
