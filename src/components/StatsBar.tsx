const stats = [
  { value: "25+", label: "Years of Excellence" },
  { value: "15,000+", label: "Professionals Trained" },
  { value: "50+", label: "Expert Courses" },
  { value: "3", label: "Global Locations" },
  { value: "98%", label: "Delegate Satisfaction" },
];

export default function StatsBar() {
  return (
    <div className="bg-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-brand-navy leading-none">{s.value}</div>
              <div className="text-brand-navy/70 text-xs mt-1 font-medium uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
