export default function DeliveryFlowDiagram() {
  // Node layout: 5 nodes, each 92px wide, 18px gap
  // Total: 5*92 + 4*18 = 460+72 = 532px; viewBox 560, left pad 14
  const nodes = [
    { x: 14,  label: 'Strategy',   accent: '#C49A3E', num: '01' },
    { x: 124, label: 'Portfolio',  accent: '#3B8FA2', num: '02' },
    { x: 234, label: 'Governance', accent: '#C49A3E', num: '03' },
    { x: 344, label: 'Delivery',   accent: '#3B8FA2', num: '04' },
    { x: 454, label: 'Benefits',   accent: '#E8CC80', num: '05' },
  ]
  const nodeW = 92
  const nodeH = 44
  const nodeY = 22
  const nodeCY = nodeY + nodeH / 2  // 44

  // Panel layout: 3 panels y=100, height=218
  const panels = [
    {
      x: 14, title: 'Portfolio Health', accent: '#C49A3E',
      items: [
        { label: 'Initiative Alpha', pct: 85, color: '#4ade80' },
        { label: 'Initiative Beta',  pct: 62, color: '#fbbf24' },
        { label: 'Initiative Gamma', pct: 78, color: '#4ade80' },
        { label: 'Initiative Delta', pct: 34, color: '#f87171' },
      ],
    },
    {
      x: 200, title: 'Benefits Realisation', accent: '#3B8FA2',
      benefits: [
        { label: 'Cost reduction',     status: 'on-track' },
        { label: 'Process efficiency', status: 'on-track' },
        { label: 'Revenue growth',     status: 'at-risk'  },
      ],
      pct: 67,
    },
    {
      x: 386, title: 'Delivery Confidence', accent: '#C49A3E',
      rating: 'HIGH',
      checks: ['Scope defined', 'Risks logged', 'Sponsor active', 'Benefits mapped', 'Schedule current'],
    },
  ]
  const panelW = 172
  const panelY = 100
  const panelH = 218

  return (
    <svg
      viewBox="0 0 574 326"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Strategy to delivery flow diagram showing portfolio, governance and benefits pipeline"
    >
      <defs>
        <pattern id="mcGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0L0 0 0 28" fill="none" stroke="#162D54" strokeWidth="0.7" />
        </pattern>
        <linearGradient id="mcNodeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D3A6E" />
          <stop offset="100%" stopColor="#0F2240" />
        </linearGradient>
        <linearGradient id="mcPanelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F2444" />
          <stop offset="100%" stopColor="#091828" />
        </linearGradient>
        <linearGradient id="mcBenefitsGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A3E60" />
          <stop offset="100%" stopColor="#162848" />
        </linearGradient>
        <filter id="mcGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="574" height="326" fill="#0A1628" rx="4" />
      <rect width="574" height="326" fill="url(#mcGrid)" opacity="0.9" rx="4" />

      {/* Subtle corner accents */}
      <path d="M0 20 L0 0 L20 0" fill="none" stroke="#C49A3E" strokeWidth="1.5" opacity="0.5" />
      <path d="M554 0 L574 0 L574 20" fill="none" stroke="#3B8FA2" strokeWidth="1.5" opacity="0.5" />
      <path d="M0 306 L0 326 L20 326" fill="none" stroke="#3B8FA2" strokeWidth="1.5" opacity="0.5" />
      <path d="M554 326 L574 326 L574 306" fill="none" stroke="#C49A3E" strokeWidth="1.5" opacity="0.5" />

      {/* ── Flow pipeline ── */}
      {nodes.map((n, i) => {
        const cx = n.x + nodeW / 2
        return (
          <g key={n.label}>
            {/* Node box */}
            <rect
              x={n.x} y={nodeY} width={nodeW} height={nodeH} rx={4}
              fill="url(#mcNodeGrad)"
              stroke={n.label === 'Benefits' ? '#E8CC80' : n.accent}
              strokeWidth={n.label === 'Benefits' ? 1.5 : 1}
              filter={n.label === 'Benefits' ? 'url(#mcGlow)' : undefined}
            />
            {/* Step number */}
            <text x={n.x + 8} y={nodeY + 14} fill={n.accent} fontSize="8" fontFamily="Inter,system-ui,sans-serif" fontWeight="600" opacity="0.8">
              {n.num}
            </text>
            {/* Node label */}
            <text x={cx} y={nodeY + 28} textAnchor="middle" fill="white" fontSize="11" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">
              {n.label}
            </text>

            {/* Connector arrow to next node */}
            {i < nodes.length - 1 && (() => {
              const ax1 = n.x + nodeW + 2
              const ax2 = nodes[i + 1].x - 2
              const ay = nodeCY
              return (
                <g>
                  <line x1={ax1} y1={ay} x2={ax2 - 5} y2={ay} stroke={n.accent} strokeWidth="1.2" opacity="0.8" />
                  <polygon
                    points={`${ax2 - 6},${ay - 3.5} ${ax2},${ay} ${ax2 - 6},${ay + 3.5}`}
                    fill={n.accent} opacity="0.8"
                  />
                </g>
              )
            })()}

            {/* Vertical connector from node to panel */}
            {i !== 1 && i !== 3 && (() => {
              const panelIdx = i === 0 ? 0 : i === 2 ? 1 : 2
              if (panelIdx > 2) return null
              const px = panels[panelIdx].x + panelW / 2
              return (
                <line
                  x1={cx} y1={nodeY + nodeH} x2={px} y2={panelY}
                  stroke={n.accent} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.35"
                />
              )
            })()}
          </g>
        )
      })}

      {/* Horizontal separator */}
      <line x1="14" y1="88" x2="560" y2="88" stroke="#1D3A6E" strokeWidth="0.8" />
      <circle cx="14" cy="88" r="2" fill="#C49A3E" opacity="0.6" />
      <circle cx="287" cy="88" r="2" fill="#3B8FA2" opacity="0.6" />
      <circle cx="560" cy="88" r="2" fill="#C49A3E" opacity="0.6" />

      {/* ── Dashboard Panels ── */}
      {/* Panel 1: Portfolio Health */}
      <g>
        <rect x={panels[0].x} y={panelY} width={panelW} height={panelH} rx={3} fill="url(#mcPanelGrad)" stroke="#1A3055" strokeWidth="0.8" />
        <rect x={panels[0].x} y={panelY} width={panelW} height={3} rx={0} fill="#C49A3E" />
        <text x={panels[0].x + 12} y={panelY + 20} fill="white" fontSize="10" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">Portfolio Health</text>
        <text x={panels[0].x + panelW - 10} y={panelY + 20} textAnchor="end" fill="#3B8FA2" fontSize="8" fontFamily="Inter,system-ui,sans-serif">Q2 2024</text>
        <line x1={panels[0].x + 12} y1={panelY + 28} x2={panels[0].x + panelW - 12} y2={panelY + 28} stroke="#1D3A6E" strokeWidth="0.6" />

        {panels[0].items!.map((item, i) => {
          const rowY = panelY + 44 + i * 40
          const barW = 68
          const fillW = (item.pct / 100) * barW
          return (
            <g key={item.label}>
              <circle cx={panels[0].x + 16} cy={rowY} r={4} fill={item.color} opacity="0.85" />
              <text x={panels[0].x + 26} y={rowY + 4} fill="#94A3B8" fontSize="8.5" fontFamily="Inter,system-ui,sans-serif">{item.label}</text>
              <rect x={panels[0].x + 12} y={rowY + 10} width={barW} height={8} rx={2} fill="#162D54" />
              <rect x={panels[0].x + 12} y={rowY + 10} width={fillW} height={8} rx={2} fill={item.color} opacity="0.75" />
              <text x={panels[0].x + panelW - 10} y={rowY + 17} textAnchor="end" fill="white" fontSize="8" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">{item.pct}%</text>
            </g>
          )
        })}
      </g>

      {/* Panel 2: Benefits Realisation */}
      <g>
        <rect x={panels[1].x} y={panelY} width={panelW} height={panelH} rx={3} fill="url(#mcPanelGrad)" stroke="#1A3055" strokeWidth="0.8" />
        <rect x={panels[1].x} y={panelY} width={panelW} height={3} rx={0} fill="#3B8FA2" />
        <text x={panels[1].x + 12} y={panelY + 20} fill="white" fontSize="10" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">Benefits Realisation</text>
        <line x1={panels[1].x + 12} y1={panelY + 28} x2={panels[1].x + panelW - 12} y2={panelY + 28} stroke="#1D3A6E" strokeWidth="0.6" />

        {/* Donut ring: centre cx=286, cy=panelY+100 r=42 */}
        {(() => {
          const cx = panels[1].x + panelW / 2
          const cy = panelY + 102
          const r = 42
          const ri = 28
          const pct = panels[1].pct! / 100
          // Background arc: full circle
          const circumference = 2 * Math.PI * r
          const dashArray = `${pct * circumference} ${circumference}`
          // We'll use a stroke-dasharray circle rotated -90deg
          return (
            <g>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#162D54" strokeWidth="14" />
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3B8FA2" strokeWidth="14" opacity="0.85"
                strokeDasharray={dashArray} strokeDashoffset="0"
                transform={`rotate(-90 ${cx} ${cy})`}
              />
              <circle cx={cx} cy={cy} r={ri} fill="#091828" />
              <text x={cx} y={cy + 5} textAnchor="middle" fill="white" fontSize="18" fontFamily="Inter,system-ui,sans-serif" fontWeight="700">{panels[1].pct}%</text>
              <text x={cx} y={cy + 17} textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="Inter,system-ui,sans-serif">on track</text>
            </g>
          )
        })()}

        {/* Benefit rows */}
        {panels[1].benefits!.map((b, i) => {
          const rowY = panelY + 162 + i * 18
          const isOnTrack = b.status === 'on-track'
          return (
            <g key={b.label}>
              <circle cx={panels[1].x + 16} cy={rowY} r={3.5} fill={isOnTrack ? '#4ade80' : '#fbbf24'} opacity="0.85" />
              <text x={panels[1].x + 26} y={rowY + 4} fill="#94A3B8" fontSize="8" fontFamily="Inter,system-ui,sans-serif">{b.label}</text>
              <text x={panels[1].x + panelW - 10} y={rowY + 4} textAnchor="end" fill={isOnTrack ? '#4ade80' : '#fbbf24'} fontSize="7.5" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">{isOnTrack ? '✓' : '!'}</text>
            </g>
          )
        })}
      </g>

      {/* Panel 3: Delivery Confidence */}
      <g>
        <rect x={panels[2].x} y={panelY} width={panelW} height={panelH} rx={3} fill="url(#mcPanelGrad)" stroke="#1A3055" strokeWidth="0.8" />
        <rect x={panels[2].x} y={panelY} width={panelW} height={3} rx={0} fill="#C49A3E" />
        <text x={panels[2].x + 12} y={panelY + 20} fill="white" fontSize="10" fontFamily="Inter,system-ui,sans-serif" fontWeight="600">Delivery Confidence</text>
        <line x1={panels[2].x + 12} y1={panelY + 28} x2={panels[2].x + panelW - 12} y2={panelY + 28} stroke="#1D3A6E" strokeWidth="0.6" />

        {/* Confidence badge */}
        <rect x={panels[2].x + panelW / 2 - 32} y={panelY + 38} width={64} height={28} rx={3} fill="#1D3A6E" />
        <text x={panels[2].x + panelW / 2} y={panelY + 57} textAnchor="middle" fill="#E8CC80" fontSize="14" fontFamily="Inter,system-ui,sans-serif" fontWeight="700" letterSpacing="2">HIGH</text>

        {/* Confidence bar */}
        {(() => {
          const bx = panels[2].x + 12
          const by = panelY + 82
          const bw = panelW - 24
          return (
            <g>
              <rect x={bx} y={by} width={bw} height={10} rx={2} fill="#162D54" />
              {/* Segments: Low / Med / High */}
              <rect x={bx} y={by} width={bw * 0.33} height={10} rx={2} fill="#f87171" opacity="0.5" />
              <rect x={bx + bw * 0.33} y={by} width={bw * 0.33} height={10} fill="#fbbf24" opacity="0.5" />
              <rect x={bx + bw * 0.66} y={by} width={bw * 0.34} height={10} rx={2} fill="#4ade80" opacity="0.65" />
              {/* Needle */}
              <line x1={bx + bw * 0.85} y1={by - 4} x2={bx + bw * 0.85} y2={by + 14} stroke="white" strokeWidth="1.5" />
              <text x={bx + 4} y={by + 22} fill="#94A3B8" fontSize="7" fontFamily="Inter,system-ui,sans-serif">Low</text>
              <text x={bx + bw / 2} y={by + 22} textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="Inter,system-ui,sans-serif">Medium</text>
              <text x={bx + bw - 4} y={by + 22} textAnchor="end" fill="#4ade80" fontSize="7" fontFamily="Inter,system-ui,sans-serif">High</text>
            </g>
          )
        })()}

        {/* Checks */}
        {panels[2].checks!.map((c, i) => {
          const rowY = panelY + 122 + i * 18
          return (
            <g key={c}>
              <circle cx={panels[2].x + 16} cy={rowY} r={5} fill="#1D3A6E" />
              <text x={panels[2].x + 16} y={rowY + 3.5} textAnchor="middle" fill="#4ade80" fontSize="7" fontFamily="Inter,system-ui,sans-serif" fontWeight="700">✓</text>
              <text x={panels[2].x + 28} y={rowY + 4} fill="#94A3B8" fontSize="8" fontFamily="Inter,system-ui,sans-serif">{c}</text>
            </g>
          )
        })}
      </g>

      {/* Floating data points decoration */}
      <circle cx="80" cy="88" r="1.5" fill="#C49A3E" opacity="0.5" />
      <circle cx="180" cy="88" r="1.5" fill="#3B8FA2" opacity="0.5" />
      <circle cx="395" cy="88" r="1.5" fill="#C49A3E" opacity="0.5" />
      <circle cx="498" cy="88" r="1.5" fill="#3B8FA2" opacity="0.5" />
    </svg>
  )
}
