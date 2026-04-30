const roles = [
  {
    number: '1',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    gradient: 'from-indigo-500 to-blue-600',
    role: 'Carer',
    description: 'Access schedules, manage care plans, and communicate with your team seamlessly.',
    points: ['Shift Management', 'Care Documentation', 'Real-time Updates'],
  },
  {
    number: '2',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    gradient: 'from-purple-500 to-violet-600',
    role: 'Employer',
    description: 'Oversee operations, manage staff, and ensure quality care delivery.',
    points: ['Staff Management', 'Resource Planning', 'Performance Analytics'],
  },
  {
    number: '3',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-teal-600',
    role: 'Admin',
    description: 'Control system settings, maintain compliance, and access comprehensive reports.',
    points: ['System Configuration', 'Compliance Monitoring', 'Advanced Reporting'],
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-100/50 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-100/50 rounded-full blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-500">Tailored experiences for every role in the care ecosystem</p>
        </div>

        {/* Connector line (desktop only) */}
        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-1/6 right-1/6 h-px bg-gradient-to-r from-indigo-200 via-purple-200 to-emerald-200 z-0" />

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((item) => (
              <div
                key={item.role}
                className="relative bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Step number */}
                <div className="absolute -top-4 left-7">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                    {item.number}
                  </div>
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-5 shadow-lg`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.role}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{item.description}</p>

                {/* Bullet points */}
                <ul className="space-y-2 mt-auto mb-6">
                  {item.points.map(point => (
                    <li key={point} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m0 14v1m8-8h-1M5 12H4m13.657-6.657l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      <span>→ {point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`inline-flex items-center gap-1 text-sm font-semibold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ stroke: 'url(#arrowGrad)' }}>
                    <defs>
                      <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
