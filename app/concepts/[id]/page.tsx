import Link from 'next/link';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';

const concepts: Record<string, { file: string; title: string; color: string }> = {
  'tactical-dashboard': {
    file: 'concept-1-tactical-dashboard.md',
    title: 'Tactical Dashboard',
    color: 'purple'
  },
  'combat-hud': {
    file: 'concept-2-combat-hud.md',
    title: 'Combat HUD',
    color: 'pink'
  },
  'command-deck': {
    file: 'design_concept_C.md',
    title: "Cipher's Command Deck",
    color: 'cyan'
  },
  'arcane-war-room': {
    file: 'design_concept_D.md',
    title: 'Arcane War Room',
    color: 'amber'
  }
};

export async function generateStaticParams() {
  return Object.keys(concepts).map((id) => ({ id }));
}

export default async function ConceptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const concept = concepts[id];

  if (!concept) {
    notFound();
  }

  // Read the markdown file
  const filePath = path.join(process.cwd(), 'app', 'concepts', concept.file);
  let markdown = '';

  try {
    markdown = fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    markdown = `# ${concept.title}\n\nConcept documentation coming soon...`;
  }

  // Simple markdown to HTML conversion (basic styling)
  const formatMarkdown = (text: string) => {
    return text
      .split('\n')
      .map((line) => {
        // Headers
        if (line.startsWith('#### ')) return `<h4 class="text-lg font-bold mt-6 mb-3 text-${concept.color}-400">${line.slice(5)}</h4>`;
        if (line.startsWith('### ')) return `<h3 class="text-xl font-bold mt-8 mb-4 text-${concept.color}-300">${line.slice(4)}</h3>`;
        if (line.startsWith('## ')) return `<h2 class="text-2xl font-bold mt-10 mb-4 text-white border-b border-gray-700 pb-2">${line.slice(3)}</h2>`;
        if (line.startsWith('# ')) return `<h1 class="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-${concept.color}-400 to-pink-600">${line.slice(2)}</h1>`;

        // Code blocks
        if (line.startsWith('```')) return line.includes('```') && line.length > 3 ? '' : (line.startsWith('```') ? '<pre class="bg-gray-900 border border-gray-700 rounded-lg p-4 my-4 overflow-x-auto"><code>' : '</code></pre>');

        // Lists
        if (line.match(/^- /)) return `<li class="ml-6 text-gray-300">${line.slice(2)}</li>`;
        if (line.match(/^\d+\. /)) return `<li class="ml-6 text-gray-300">${line.replace(/^\d+\. /, '')}</li>`;

        // Bold and emphasis
        let formatted = line
          .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
          .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
          .replace(/`(.+?)`/g, '<code class="bg-gray-800 px-2 py-1 rounded text-sm text-cyan-400">$1</code>');

        // Empty lines
        if (!formatted.trim()) return '<br />';

        // Regular paragraphs
        if (!formatted.startsWith('<')) {
          return `<p class="text-gray-300 mb-4 leading-relaxed">${formatted}</p>`;
        }

        return formatted;
      })
      .join('\n');
  };

  const colorClasses: Record<string, string> = {
    purple: 'from-purple-400 to-pink-600',
    pink: 'from-pink-400 to-purple-600',
    cyan: 'from-cyan-400 to-teal-600',
    amber: 'from-amber-400 to-orange-600'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to all concepts</span>
        </Link>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-8 md:p-12">
            <div
              className="prose prose-invert prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: formatMarkdown(markdown) }}
            />
          </div>

          {/* Navigation to other concepts */}
          <div className="mt-12">
            <h3 className="text-xl font-bold mb-4">Explore Other Concepts</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(concepts)
                .filter(([conceptId]) => conceptId !== id)
                .map(([conceptId, c]) => (
                  <Link
                    key={conceptId}
                    href={`/concepts/${conceptId}`}
                    className={`bg-gray-800/50 border-2 border-${c.color}-500/30 hover:border-${c.color}-500 rounded-lg p-4 transition-all hover:scale-105`}
                  >
                    <h4 className="font-bold mb-1">{c.title}</h4>
                    <p className="text-sm text-gray-400">View concept →</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
