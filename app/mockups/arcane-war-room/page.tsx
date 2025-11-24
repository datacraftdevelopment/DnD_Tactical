import Link from 'next/link';

export default function ArcaneWarRoomMock() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white">
      <div className="border-b border-amber-500/30 bg-gray-900/70 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
            ← Back to Concepts
          </Link>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-400 to-purple-400">
            Arcane War Room
          </h1>
          <div className="text-xs text-gray-400 uppercase tracking-[0.3em]">Concept D</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="bg-gray-900/60 border border-amber-500/20 rounded-2xl p-4 shadow-xl shadow-amber-500/10">
          <div className="relative w-full rounded-xl overflow-hidden border border-amber-500/30 bg-black">
            <iframe
              src="/mockups/arcane-war-room/index.html"
              title="Arcane War Room Prototype"
              className="w-full h-[75vh] md:h-[80vh] border-0"
              allow="clipboard-write"
            />
          </div>
        </div>
        <p className="text-sm text-gray-400 text-center">
          Explore the orbital sigil flow with mock combat data. All interactions are front-end only for review.
        </p>
      </div>
    </div>
  );
}
