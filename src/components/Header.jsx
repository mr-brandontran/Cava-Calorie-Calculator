import React from 'react';
import CavaLogo from './CavaLogo';
import { RotateCcw } from 'lucide-react';

export default function Header({ 
  selectedCount = 0,
  onReset
}) {
  return (
    <header className="bg-white border-b border-[#E5E0DB] sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: Authentic CAVA Wordmark Logo & Subtitle */}
        <div className="flex items-center">
          <CavaLogo className="h-7" />
        </div>

        {/* Right: Quick Reset if selected */}
        {selectedCount > 0 && (
          <div className="flex items-center">
            <button
              onClick={onReset}
              className="flex items-center space-x-1.5 text-xs font-condensed font-bold uppercase tracking-wider text-[#6E6E6E] hover:text-[#8C1D24] px-2.5 py-1.5 rounded hover:bg-gray-100 transition-colors"
              title="Clear all selections"
              aria-label="Reset"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
