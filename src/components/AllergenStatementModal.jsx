import React from 'react';
import { X, AlertTriangle, ShieldCheck, ExternalLink, SlidersHorizontal, Info } from 'lucide-react';

export default function AllergenStatementModal({ isOpen, onClose, onOpenFilters }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      onClick={onClose}
    >
      {/* Modal Surface */}
      <div 
        className="bg-white w-full max-w-xl rounded-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden font-sans border border-[#E5E0DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E5E0DB] flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#8C1D24]/10 text-[#8C1D24] flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={18} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-lg font-condensed font-black uppercase tracking-tight text-[#451400]">
                CAVA Allergen Statement & Advisory
              </h3>
              <p className="text-xs text-[#6E6E6E]">
                Official kitchen handling & cross-contact information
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

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#2B110B] leading-relaxed">
          {/* Official Kitchen Notice */}
          <div className="bg-[#FAF8F5] border border-[#E5E0DB] p-4 rounded-xl space-y-2">
            <span className="font-bold text-xs text-[#451400] uppercase tracking-wider block">
              Official Kitchen & Cross-Contact Statement
            </span>
            <p className="text-xs text-[#4A4A4A] leading-normal italic">
              "While we take great care to identify allergens and avoid contamination, we encourage guests to review this guide routinely if you have any food allergies or intolerances or specific dietary restrictions. We cannot guarantee that our ingredients are 100% free of allergens or animal products, particularly given our reliance on supplier information, potential for allergen cross-contact with other foods, including salmon and shrimp, in shared preparation and cooking areas, and potential ingredient substitutions."
            </p>
          </div>

          {/* Key Allergen Breakdown */}
          <div>
            <h4 className="font-condensed font-bold text-sm uppercase tracking-wider text-[#451400] mb-3">
              Common Allergens at CAVA
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Sesame */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#8C1D24] font-bold block mb-0.5">Sesame</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Found in <strong>Hummus</strong>, <strong>Red Pepper Hummus</strong>, and <strong>Lemon Herb Tahini</strong> dressing.
                </p>
              </div>

              {/* Milk / Dairy */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#8C1D24] font-bold block mb-0.5">Milk / Dairy</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Found in <strong>Crazy Feta®</strong>, <strong>Tzatziki</strong>, <strong>Crumbled Feta</strong>, <strong>Greek Goddess</strong>, and <strong>Yogurt Dill</strong> dressings.
                </p>
              </div>

              {/* Wheat / Gluten */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#8C1D24] font-bold block mb-0.5">Wheat / Gluten</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Found in <strong>Whole Pita</strong>, <strong>Side Pita</strong>, <strong>Pita Chips</strong>, <strong>Pita Crisps</strong>, <strong>Falafel</strong>, and baked sweets.
                </p>
              </div>

              {/* Fish / Salmon */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#8C1D24] font-bold block mb-0.5">Fish (Fin Fish)</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Found in <strong>Glazed Salmon</strong>. Prepared on shared kitchen grills.
                </p>
              </div>

              {/* Soy & Eggs */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#8C1D24] font-bold block mb-0.5">Soy & Eggs</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Found in packaged bakery cookies, brownies, and blondies.
                </p>
              </div>

              {/* Peanuts & Tree Nuts */}
              <div className="border border-[#E5E0DB] rounded-lg p-3 bg-white">
                <strong className="text-[#2E6B34] font-bold block mb-0.5">Peanuts & Tree Nuts</strong>
                <p className="text-[11px] text-[#6E6E6E]">
                  Not present in standard savory line items, but bakery desserts may be made in facilities handling tree nuts.
                </p>
              </div>
            </div>
          </div>

          {/* Restaurant Safety Guidance */}
          <div className="border-t border-[#E5E0DB] pt-4 space-y-2">
            <h4 className="font-condensed font-bold text-sm uppercase tracking-wider text-[#451400]">
              In-Restaurant Allergy Protocol
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#555]">
              <li>Inform the team member before ordering that you have a severe food allergy.</li>
              <li>You may request team members to wash their hands, change their gloves, and use sanitized utensils.</li>
              <li>You can request team members to scoop ingredients from fresh, untouched containers from the walk-in cooler.</li>
            </ul>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-[#E5E0DB] bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            {onOpenFilters && (
              <button
                type="button"
                onClick={onOpenFilters}
                className="flex items-center space-x-1.5 text-xs font-condensed font-bold uppercase tracking-wider text-[#451400] hover:underline"
              >
                <SlidersHorizontal size={13} />
                <span>Filter by Allergens Now</span>
              </button>
            )}

            <a
              href="https://cava.com/allergens"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-xs text-[#6E6E6E] hover:text-[#451400] hover:underline"
            >
              <span>Official CAVA Allergen PDF</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="bg-[#451400] hover:bg-[#330E00] text-white px-5 py-2 rounded-[3px] font-condensed font-bold text-xs uppercase tracking-wider transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
