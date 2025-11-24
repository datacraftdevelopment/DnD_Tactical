'use client';

import { useEffect, useRef } from 'react';

interface RollContextMenuProps {
  x: number;
  y: number;
  onRoll: (mode: 'normal' | 'advantage' | 'disadvantage') => void;
  onClose: () => void;
}

export function RollContextMenu({ x, y, onRoll, onClose }: RollContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="fixed z-50 bg-gray-800 border border-gray-600 rounded-lg shadow-xl py-1 min-w-[160px]"
      style={{ left: x, top: y }}
    >
      <button
        onClick={() => onRoll('normal')}
        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2"
      >
        <span className="w-6 h-6 flex items-center justify-center bg-gray-600 rounded text-xs">d20</span>
        <span>Normal Roll</span>
      </button>
      <button
        onClick={() => onRoll('advantage')}
        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2"
      >
        <span className="w-6 h-6 flex items-center justify-center bg-green-600 rounded text-xs font-bold">A</span>
        <span>Advantage</span>
      </button>
      <button
        onClick={() => onRoll('disadvantage')}
        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2"
      >
        <span className="w-6 h-6 flex items-center justify-center bg-red-600 rounded text-xs font-bold">D</span>
        <span>Disadvantage</span>
      </button>
    </div>
  );
}
