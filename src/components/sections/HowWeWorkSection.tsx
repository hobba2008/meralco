const steps = [
  {
    num: '01',
    label: 'Define',
    description: 'Clarify outcomes, benefits, scope and success criteria.',
  },
  {
    num: '02',
    label: 'Diagnose',
    description: 'Assess governance, risks, capability, reporting and alignment.',
  },
  {
    num: '03',
    label: 'Design',
    description: 'Develop governance models, tools, training and delivery support.',
  },
  {
    num: '04',
    label: 'Deliver',
    description: 'Support implementation through advisory, workshops and facilitation.',
  },
  {
    num: '05',
    label: 'Assure',
    description: 'Review delivery confidence, risks, decisions and progress.',
  },
  {
    num: '06',
    label: 'Embed',
    description: 'Transfer capability and create sustainable ways of working.',
  },
]

export default function HowWeWorkSection() {
  return (
    <section className="bg-navy-900 py-24 lg:py-28 relative overflow-hidden" aria-labelledby="how-heading">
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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Our Approach</span>
          </div>
          <h2 id="how-heading" className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            A structured approach to delivery confidence
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4 relative">
          {/* Connecting line (desktop) */}
          <div className="absolute top-7 left-0 right-0 h-px bg-navy-700 hidden lg:block pointer-events-none" />

          {steps.map((step, i) => (
            <div key={step.label} className="relative flex flex-col items-center text-center lg:text-left lg:items-start">
              {/* Number circle */}
              <div className="relative z-10 w-14 h-14 rounded-full bg-navy-800 border-2 border-navy-700 flex items-center justify-center mb-5 group-hover:border-gold-500 transition-colors">
                <span className="text-gold-400 text-sm font-bold">{step.num}</span>
                {/* Active pulse for first step */}
                {i === 0 && (
                  <span className="absolute inset-0 rounded-full border-2 border-gold-500/30 animate-ping" style={{ animationDuration: '3s' }} />
                )}
              </div>

              {/* Content */}
              <div>
                <h3 className="text-white font-bold text-base mb-2">{step.label}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>

              {/* Mobile connector */}
              {i < steps.length - 1 && (
                <div className="lg:hidden absolute -right-3 top-7 w-6 h-px bg-navy-700" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-14 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-slate-400 text-sm max-w-lg">
            Our approach is adaptable to the scale and nature of your organisation's delivery challenges — from targeted advisory assignments to structured programmes of work.
          </p>
          <a
            href="/contact"
            className="btn-primary shrink-0"
          >
            Discuss your situation
          </a>
        </div>
      </div>
    </section>
  )
}
