const partners = [
  {
    abbr: 'LTU',
    name: 'La Trobe University',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    abbr: 'ACAMI',
    name: 'ACAMI',
    color: 'from-purple-600 to-violet-700',
  },
  {
    abbr: 'HCF',
    name: 'Health Care Federation',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    abbr: 'CA',
    name: 'Care Alliance',
    color: 'from-rose-500 to-pink-600',
  },
  {
    abbr: 'MG',
    name: 'MedGuard',
    color: 'from-amber-500 to-orange-600',
  },
  {
    abbr: 'SCN',
    name: 'Silver Care Network',
    color: 'from-cyan-500 to-sky-600',
  },
  {
    abbr: 'WC',
    name: 'WellCare',
    color: 'from-indigo-500 to-blue-600',
  },
]

export default function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">Partnerships</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Trusted by Leading Organisations
          </h2>
          <p className="text-lg text-gray-500">
            Join hundreds of care providers transforming their operations
          </p>
        </div>

        {/* Logo grid */}
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8">
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map(partner => (
              <div
                key={partner.abbr}
                className="group flex flex-col items-center gap-2"
                title={partner.name}
              >
                <div
                  className={`w-20 h-14 sm:w-24 sm:h-16 rounded-xl bg-gradient-to-br ${partner.color} flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-0.5 transition-all duration-200`}
                >
                  <span className="text-white font-bold text-sm sm:text-base tracking-wide">{partner.abbr}</span>
                </div>
                <span className="text-xs text-gray-400 text-center max-w-[80px] sm:max-w-[96px] leading-tight">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { value: '50K+', label: 'Active Carers', icon: '👩‍⚕️' },
            { value: '1000+', label: 'Care Facilities', icon: '🏥' },
            { value: '99.9%', label: 'Uptime SLA', icon: '⚡' },
          ].map(stat => (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-1">{stat.icon}</div>
              <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
