import Link from 'next/link';

export default function CommandDeckMock() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900 text-white">
      <div className="border-b border-cyan-500/30 bg-gray-900/70 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
            ← Back to Concepts
          </Link>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-300">
            Cipher&apos;s Command Deck
          </h1>
          <div className="text-xs text-gray-400 uppercase tracking-[0.3em]">Concept C</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="bg-gray-900/60 border border-cyan-500/20 rounded-2xl p-4 shadow-xl shadow-cyan-500/10">
          <div className="relative w-full rounded-xl overflow-hidden border border-cyan-500/30 bg-black">
            <iframe
              src="/mockups/command-deck/index.html"
              title="Command Deck Prototype"
              className="w-full h-[75vh] md:h-[80vh] border-0"
              allow="clipboard-write"
            />
          </div>
        </div>
        <p className="text-sm text-gray-400 text-center">
          This mock is powered by static data for Cipher. Buttons provide visual feedback only—no backend calls.
        </p>
      </div>
    </div>
  );
}
