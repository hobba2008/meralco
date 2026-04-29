const clients = [
  "Gulf Energy Holdings",
  "Al Fardan Group",
  "Meridian Consulting",
  "PetroLink Services",
  "Bosphorus Capital",
  "Emirates NBD",
  "SABIC",
  "British Petroleum",
  "Deloitte MENA",
  "ADNOC",
];

export default function ClientLogosStrip() {
  return (
    <section className="bg-brand-light py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
          Trusted by Leading Organisations Worldwide
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {clients.map((name) => (
            <div
              key={name}
              className="bg-white border border-brand-border rounded-lg px-5 py-3 text-xs font-semibold text-gray-500 shadow-sm"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
