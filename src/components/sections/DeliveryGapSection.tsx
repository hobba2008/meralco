export default function DeliveryGapSection() {
  const problems = [
    'Unclear priorities',
    'Weak governance',
    'Fragmented projects',
    'Resource misalignment',
    'Benefits not realised',
  ]

  return (
    <section className="bg-cream-100 py-24 lg:py-28" aria-labelledby="gap-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label + heading */}
        <div className="max-w-2xl mb-16">
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">The Delivery Challenge</span>
          </div>
          <h2 id="gap-heading" className="text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight leading-tight mb-6">
            Ambition is not enough.<br />
            <span className="text-navy-600">Delivery needs discipline.</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Many organisations have strong strategies, capable people and ambitious transformation plans. Yet delivery often struggles because strategy, portfolios, projects, governance and benefits are not properly connected.
          </p>
        </div>

        {/* Bridge visual */}
        <div className="relative mb-12">
          {/* Track */}
          <div className="flex items-stretch gap-0">
            {/* Strategic Intent block */}
            <div className="shrink-0 bg-navy-800 text-white px-6 py-8 sm:px-8 sm:py-10 rounded-l-sm min-w-[160px] sm:min-w-[200px] flex flex-col justify-center">
              <p className="text-xs font-semibold text-gold-400 uppercase tracking-widest mb-2">Start</p>
              <h3 className="text-xl font-bold leading-tight">Strategic<br />Intent</h3>
            </div>

            {/* Gap zone */}
            <div className="flex-1 bg-slate-100 border-t border-b border-dashed border-slate-300 relative overflow-hidden min-h-[120px]">
              {/* Dashed centre line */}
              <div className="absolute inset-y-0 left-0 right-0 flex items-center">
                <div className="w-full h-px border-t-2 border-dashed border-slate-300" />
              </div>

              {/* Problem labels */}
              <div className="relative h-full flex items-center justify-center py-4">
                <div className="flex flex-wrap justify-center gap-2 px-4">
                  {problems.map((p, i) => (
                    <span
                      key={p}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm border ${
                        i % 2 === 0
                          ? 'bg-white border-red-200 text-red-700'
                          : 'bg-white border-amber-200 text-amber-700'
                      }`}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gap label */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-200 text-slate-500 text-xs px-3 py-0.5 rounded-full font-medium tracking-wide uppercase whitespace-nowrap">
                The Delivery Gap
              </div>
            </div>

            {/* Delivered Outcomes block */}
            <div className="shrink-0 bg-navy-900 text-white px-6 py-8 sm:px-8 sm:py-10 rounded-r-sm min-w-[160px] sm:min-w-[200px] flex flex-col justify-center border-l-4 border-gold-500">
              <p className="text-xs font-semibold text-gold-400 uppercase tracking-widest mb-2">Goal</p>
              <h3 className="text-xl font-bold leading-tight">Delivered<br />Outcomes</h3>
            </div>
          </div>

          {/* Bridge label */}
          <div className="mt-4 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 text-sm font-semibold">
              <span className="w-4 h-px bg-gold-500" />
              <span>Meral Consulting helps close this gap</span>
              <span className="w-4 h-px bg-gold-500" />
            </div>
          </div>
        </div>

        {/* Body copy */}
        <div className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6 text-slate-600 text-base leading-relaxed">
            <p>
              Priorities become blurred. Resources are stretched. Decision-making slows down. Project boards become reporting forums rather than governance bodies.
            </p>
            <p>
              Benefits are promised but not protected. Delivery confidence declines. The gap between strategic ambition and delivered outcomes widens.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
