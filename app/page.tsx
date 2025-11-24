import Link from 'next/link';

export default function Home() {
  const concepts = [
    {
      id: 'tactical-dashboard',
      title: 'Tactical Dashboard',
      subtitle: 'Concept A',
      description: 'Clean, organized dashboard with clear compartmentalization. Three-column layout with action economy taking center stage.',
      color: 'purple',
      gradient: 'from-blue-500 to-purple-600',
      borderColor: 'border-purple-500/30 hover:border-purple-500',
      shadowColor: 'hover:shadow-purple-500/20',
      textColor: 'text-purple-400 group-hover:text-purple-300',
      mockupUrl: '/mockups/tactical-dashboard',
      features: [
        'Traditional structured layout',
        'Information-dense & scannable',
        'Familiar desktop pattern'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      )
    },
    {
      id: 'combat-hud',
      title: 'Combat HUD',
      subtitle: 'Concept B',
      description: 'Immersive game overlay with floating widgets and radial action menu. Magical effects and CRPG-style interface.',
      color: 'pink',
      gradient: 'from-pink-500 to-purple-600',
      borderColor: 'border-pink-500/30 hover:border-pink-500',
      shadowColor: 'hover:shadow-pink-500/20',
      textColor: 'text-pink-400 group-hover:text-pink-300',
      mockupUrl: '/mockups/combat-hud',
      features: [
        'Immersive gaming aesthetic',
        'Radial wheel navigation',
        'Rich visual effects'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      )
    },
    {
      id: 'command-deck',
      title: 'Command Deck',
      subtitle: 'Concept C',
      description: 'High-clarity tactical HUD with neon circuitry. Action pads fire and clear without hunting through menus.',
      color: 'cyan',
      gradient: 'from-cyan-500 to-teal-600',
      borderColor: 'border-cyan-500/30 hover:border-cyan-500',
      shadowColor: 'hover:shadow-cyan-500/20',
      textColor: 'text-cyan-400 group-hover:text-cyan-300',
      mockupUrl: '/mockups/command-deck',
      features: [
        'Circuit-like animated borders',
        'Stasis vault for depleted actions',
        'Neon magenta & hyper teal palette'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      id: 'arcane-war-room',
      title: 'Arcane War Room',
      subtitle: 'Concept D',
      description: 'Floating sanctum where actions manifest as arcane sigils orbiting a hexagonal dais. Ritualized combat control.',
      color: 'amber',
      gradient: 'from-amber-500 to-orange-600',
      borderColor: 'border-amber-500/30 hover:border-amber-500',
      shadowColor: 'hover:shadow-amber-500/20',
      textColor: 'text-amber-400 group-hover:text-amber-300',
      mockupUrl: '/mockups/arcane-war-room',
      features: [
        'Orbital action interface',
        'Molten brass & arcane violet',
        'Spectral dice animations'
      ],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            D&D Combat Interface
          </h1>
          <p className="text-xl text-gray-300 mb-2">Design Concepts</p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Lightning-fast combat interface that reduces turn execution from 15+ clicks to 1-2 clicks
          </p>
        </div>

        {/* Design Concepts Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto mb-16">
          {concepts.map((concept) => (
            <Link key={concept.id} href={`/concepts/${concept.id}`} className="group">
              <div className={`bg-gray-800/50 backdrop-blur-sm border-2 ${concept.borderColor} rounded-lg p-8 transition-all duration-300 hover:shadow-xl ${concept.shadowColor} hover:scale-105`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${concept.gradient} rounded-lg flex items-center justify-center`}>
                    {concept.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{concept.title}</h2>
                    <p className="text-sm text-gray-400">{concept.subtitle}</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-4">
                  {concept.description}
                </p>

                <div className="space-y-2 mb-6">
                  {concept.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                      <span className="text-green-400">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/concepts/${concept.id}`}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 border ${concept.borderColor} rounded ${concept.textColor} hover:bg-gray-700/30 transition-all`}
                  >
                    <span className="font-semibold text-sm">Read Docs</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </Link>
                  {concept.mockupUrl && (
                    <Link
                      href={concept.mockupUrl}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r ${concept.gradient} rounded text-white font-semibold text-sm hover:shadow-lg transition-all`}
                    >
                      <span>Live Demo</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">Quick Comparison</h3>
          <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/30 rounded-lg overflow-x-auto">
            <table className="w-full">
              <thead className="bg-purple-900/30">
                <tr>
                  <th className="px-6 py-3 text-left">Aspect</th>
                  <th className="px-6 py-3 text-left">A: Dashboard</th>
                  <th className="px-6 py-3 text-left">B: HUD</th>
                  <th className="px-6 py-3 text-left">C: Command</th>
                  <th className="px-6 py-3 text-left">D: Arcane</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                <tr>
                  <td className="px-6 py-4 text-gray-400">Layout</td>
                  <td className="px-6 py-4">3-column</td>
                  <td className="px-6 py-4">Floating widgets</td>
                  <td className="px-6 py-4">3-column grid</td>
                  <td className="px-6 py-4">Orbital dais</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-400">Navigation</td>
                  <td className="px-6 py-4">Vertical sections</td>
                  <td className="px-6 py-4">Radial wheel</td>
                  <td className="px-6 py-4">Command pads</td>
                  <td className="px-6 py-4">Orbiting sigils</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-400">Aesthetic</td>
                  <td className="px-6 py-4">Professional</td>
                  <td className="px-6 py-4">Immersive</td>
                  <td className="px-6 py-4">Neon tactical</td>
                  <td className="px-6 py-4">Arcane ritual</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-400">Complexity</td>
                  <td className="px-6 py-4">Low</td>
                  <td className="px-6 py-4">Medium</td>
                  <td className="px-6 py-4">Medium</td>
                  <td className="px-6 py-4">High</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Character Reference */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>⚔️</span>
              <span>Character Reference: Cipher</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 mb-1">Class & Level</p>
                <p className="font-semibold">Warlock 2 (The Fiend)</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Race</p>
                <p className="font-semibold">Changeling</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Hit Points</p>
                <p className="font-semibold">20/20 HP</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Spell Slots</p>
                <p className="font-semibold">Level 1: 2 slots</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          <p>Design concepts for personal D&D combat optimization tool</p>
          <p className="mt-2">Goal: Reduce turn execution from 15+ clicks to 1-2 clicks</p>
        </div>
      </div>
    </div>
  );
}
