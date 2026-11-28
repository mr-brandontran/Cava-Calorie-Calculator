import React from 'react';
import { X, Check, SlidersHorizontal } from 'lucide-react';
import { DIETARY_FILTERS } from '../data/cavaMenuData';

export default function DietaryModal({ isOpen, onClose, filters, onToggleFilter, onResetFilters }) {
  if (!isOpen) return null;

  const dietFilters = DIETARY_FILTERS.filter((f) => f.group === 'diet');
  const avoidingFilters = DIETARY_FILTERS.filter((f) => f.group === 'avoiding');
  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      onClick={onClose}
    >
      {/* Modal Surface */}
      <div 
        className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden font-sans border border-[#E5E0DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E5E0DB] flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#451400]/10 text-[#451400] flex items-center justify-center flex-shrink-0">
              <SlidersHorizontal size={18} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-lg font-condensed font-black uppercase tracking-tight text-[#451400]">
                Dietary & Allergen Preferences
              </h3>
              <p className="text-xs text-[#6E6E6E]">
                Filter ingredients based on your dietary lifestyle and allergens
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#451400] hover:bg-gray-100 flex items-center justify-center border border-[#E5E0DB] transition-all"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Lifestyles */}
          <div>
            <span className="text-[11px] font-condensed font-bold uppercase tracking-wider text-[#451400] block mb-2.5">
              Plant-Based / Lifestyle
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {dietFilters.map((df) => {
                const isActive = !!filters[df.id];
                return (
                  <button
                    key={df.id}
                    type="button"
                    onClick={() => onToggleFilter(df.id)}
                    className={`px-3.5 py-3 rounded-lg border text-xs font-bold flex items-center justify-between transition-all active:scale-98 select-none cursor-pointer ${
                      isActive
                        ? 'bg-[#2E6B34] text-white border-[#2E6B34] shadow-sm'
                        : 'bg-[#FAF8F5] text-[#2B110B] border-[#E5E0DB] hover:bg-[#F2EFEA] hover:border-gray-400'
                    }`}
                  >
                    <span className="font-sans">{df.label}</span>
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-white text-[#2E6B34] border-white shadow-2xs'
                          : 'border-gray-400 bg-white'
                      }`}
                    >
                      {isActive && <Check size={11} strokeWidth={3.5} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Allergens / Avoiding */}
          <div>
            <span className="text-[11px] font-condensed font-bold uppercase tracking-wider text-[#451400] block mb-2.5">
              I'm Avoiding / Allergies
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {avoidingFilters.map((af) => {
                const isActive = !!filters[af.id];
                return (
                  <button
                    key={af.id}
                    type="button"
                    onClick={() => onToggleFilter(af.id)}
                    className={`px-3.5 py-3 rounded-lg border text-xs font-bold flex items-center justify-between transition-all active:scale-98 select-none cursor-pointer ${
                      isActive
                        ? 'bg-[#8C1D24] text-white border-[#8C1D24] shadow-sm'
                        : 'bg-[#FAF8F5] text-[#2B110B] border-[#E5E0DB] hover:bg-[#F2EFEA] hover:border-gray-400'
                    }`}
                  >
                    <span className="font-sans">{af.label}</span>
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-white text-[#8C1D24] border-white shadow-2xs'
                          : 'border-gray-400 bg-white'
                      }`}
                    >
                      {isActive && <Check size={11} strokeWidth={3.5} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Allergen Notice */}
          <div className="bg-[#FAF8F5] border border-[#E5E0DB] p-3.5 rounded-lg text-[11px] text-[#555] leading-relaxed">
            <strong className="text-[#451400] font-bold">Kitchen Notice:</strong> While CAVA takes precautions, foods are prepared in shared kitchen areas. Please notify staff of severe allergies before ordering.
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E5E0DB] bg-[#FAF8F5] flex items-center justify-between safe-bottom">
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-bold uppercase tracking-wider font-condensed text-[#6E6E6E] hover:text-[#8C1D24] underline underline-offset-2 transition-colors cursor-pointer"
          >
            Clear all
          </button>
          
          <button
            type="button"
            onClick={onClose}
            className="bg-[#451400] hover:bg-[#330E00] text-white px-6 py-2.5 rounded-[4px] font-condensed font-bold text-xs uppercase tracking-wider shadow-xs transition-all active:scale-98 cursor-pointer"
          >
            Done {activeCount > 0 ? `(${activeCount} Active)` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
