'use client';

interface ActionEconomyTrackerProps {
  usedActions: {
    action: boolean;
    bonus_action: boolean;
    reaction: boolean;
    movement: boolean;
    opportunity: boolean;
  };
  onToggle: (actionType: keyof ActionEconomyTrackerProps['usedActions']) => void;
  onReset: () => void;
}

export function ActionEconomyTracker({ usedActions, onToggle, onReset }: ActionEconomyTrackerProps) {
  const actions = [
    { key: 'action' as const, label: 'Action', icon: '⚔️' },
    { key: 'bonus_action' as const, label: 'Bonus', icon: '⚡' },
    { key: 'reaction' as const, label: 'Reaction', icon: '🛡️' },
    { key: 'movement' as const, label: 'Move', icon: '🏃' },
    { key: 'opportunity' as const, label: 'Opportunity', icon: '🎯' },
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-2 border border-cyan-500/30 mb-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wide whitespace-nowrap">Action</h3>
          {actions.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => onToggle(key)}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all ${
                usedActions[key]
                  ? 'bg-gray-700 border border-gray-600 opacity-50 text-gray-500'
                  : 'bg-cyan-600/20 border border-cyan-500/50 hover:border-cyan-500/70 text-cyan-300'
              }`}
            >
              <span className="text-sm">{icon}</span>
              <span className="font-semibold">{label}</span>
              {usedActions[key] && <span>✓</span>}
            </button>
          ))}
        </div>
        <button
          onClick={onReset}
          className="px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded border border-gray-600 text-gray-300 transition-colors whitespace-nowrap"
        >
          Reset Turn
        </button>
      </div>
    </div>
  );
}
