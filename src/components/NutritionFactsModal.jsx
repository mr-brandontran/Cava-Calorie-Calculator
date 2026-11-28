import React, { useState } from 'react';
import { X, Copy, Check, FileText } from 'lucide-react';

export default function NutritionFactsModal({ isOpen, onClose, totals, selectedItemsList }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // FDA % Daily Values based on a 2,000 calorie diet
  const dvFat = Math.round((totals.totalFat / 78) * 100);
  const dvSatFat = Math.round((totals.satFat / 20) * 100);
  const dvChol = Math.round((totals.chol / 300) * 100);
  const dvSodium = Math.round((totals.sodium / 2300) * 100);
  const dvCarb = Math.round((totals.carb / 275) * 100);
  const dvFiber = Math.round((totals.fiber / 28) * 100);

  const handleCopy = () => {
    const text = `My CAVA Meal Nutrition:
Calories: ${totals.cal} kcal
Total Fat: ${totals.totalFat}g (${dvFat}% DV)
  - Saturated Fat: ${totals.satFat}g (${dvSatFat}% DV)
  - Trans Fat: ${totals.transFat}g
Cholesterol: ${totals.chol}mg (${dvChol}% DV)
Sodium: ${totals.sodium}mg (${dvSodium}% DV)
Total Carbohydrates: ${totals.carb}g (${dvCarb}% DV)
  - Dietary Fiber: ${totals.fiber}g (${dvFiber}% DV)
  - Total Sugars: ${totals.sugar}g
Protein: ${totals.protein}g

Calculated with CAVA Nutrition Calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      onClick={onClose}
    >
      {/* Modal Surface */}
      <div 
        className="bg-white w-full max-w-md rounded-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden font-sans border border-[#E5E0DB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E0DB] flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-[#451400]/10 text-[#451400] flex items-center justify-center flex-shrink-0">
              <FileText size={16} strokeWidth={2.5} />
            </div>
            <h3 className="font-condensed font-black uppercase text-base text-[#451400] tracking-tight">
              Nutrition Facts & Summary
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#451400] hover:bg-gray-100 flex items-center justify-center border border-[#E5E0DB] transition-all"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Body: Official FDA-Style Nutrition Facts Panel */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div className="border-[2px] border-black p-4 font-sans text-black bg-white rounded-sm">
            {/* Header */}
            <h2 className="text-3xl font-black leading-none tracking-tight font-condensed uppercase">
              Nutrition Facts
            </h2>
            <div className="text-xs border-b border-black pb-1 mt-1 font-medium">
              1 serving per custom bowl / meal
            </div>

            {/* Serving Size */}
            <div className="flex justify-between items-baseline font-bold text-sm border-b-[8px] border-black py-1">
              <span>Serving size</span>
              <span>1 Custom Bowl</span>
            </div>

            {/* Calories */}
            <div className="border-b-[4px] border-black py-1">
              <div className="text-xs font-bold leading-none">Amount per serving</div>
              <div className="flex justify-between items-baseline leading-none mt-1">
                <span className="text-3xl font-black font-condensed">Calories</span>
                <span className="text-3xl font-black font-condensed num-tabular">{totals.cal}</span>
              </div>
            </div>

            {/* % Daily Value Statement */}
            <div className="text-right text-[11px] font-bold border-b border-black py-1">
              % Daily Value*
            </div>

            {/* Nutrient Rows */}
            <div className="text-xs divide-y divide-black/80">
              {/* Total Fat */}
              <div className="flex justify-between py-1">
                <span>
                  <strong className="font-bold">Total Fat</strong> {totals.totalFat}g
                </span>
                <span className="font-bold num-tabular">{dvFat}%</span>
              </div>

              {/* Saturated Fat */}
              <div className="flex justify-between py-1 pl-4 text-[11px]">
                <span>Saturated Fat {totals.satFat}g</span>
                <span className="font-bold num-tabular">{dvSatFat}%</span>
              </div>

              {/* Trans Fat */}
              <div className="flex justify-between py-1 pl-4 text-[11px]">
                <span>Trans Fat {totals.transFat}g</span>
                <span></span>
              </div>

              {/* Cholesterol */}
              <div className="flex justify-between py-1">
                <span>
                  <strong className="font-bold">Cholesterol</strong> {totals.chol}mg
                </span>
                <span className="font-bold num-tabular">{dvChol}%</span>
              </div>

              {/* Sodium */}
              <div className="flex justify-between py-1">
                <span>
                  <strong className="font-bold">Sodium</strong> {totals.sodium}mg
                </span>
                <span className="font-bold num-tabular">{dvSodium}%</span>
              </div>

              {/* Total Carbohydrate */}
              <div className="flex justify-between py-1">
                <span>
                  <strong className="font-bold">Total Carbohydrate</strong> {totals.carb}g
                </span>
                <span className="font-bold num-tabular">{dvCarb}%</span>
              </div>

              {/* Dietary Fiber */}
              <div className="flex justify-between py-1 pl-4 text-[11px]">
                <span>Dietary Fiber {totals.fiber}g</span>
                <span className="font-bold num-tabular">{dvFiber}%</span>
              </div>

              {/* Total Sugars */}
              <div className="flex justify-between py-1 pl-4 text-[11px]">
                <span>Total Sugars {totals.sugar}g</span>
                <span></span>
              </div>

              {/* Protein */}
              <div className="flex justify-between py-1 border-t-[8px] border-black">
                <span>
                  <strong className="font-black text-sm">Protein</strong> {totals.protein}g
                </span>
                <span className="font-bold num-tabular">
                  {Math.round((totals.protein / 50) * 100)}%
                </span>
              </div>
            </div>

            {/* Footnote */}
            <div className="border-t-[4px] border-black pt-1.5 mt-1 text-[9px] leading-tight text-gray-700">
              *The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice. Handcrafted meals may vary.
            </div>
          </div>

          {/* Selected Ingredients Breakdown */}
          {selectedItemsList && selectedItemsList.length > 0 && (
            <div className="bg-[#FAF8F5] rounded-xl p-4 border border-[#E5E0DB]">
              <h4 className="text-xs font-condensed font-bold uppercase tracking-wider text-[#451400] mb-2.5">
                Ingredients in this Bowl ({selectedItemsList.length}):
              </h4>
              <ul className="divide-y divide-[#E5E0DB] text-xs">
                {selectedItemsList.map((item, idx) => (
                  <li key={idx} className="py-1.5 flex justify-between items-center">
                    <div>
                      <span className="font-semibold text-[#2B110B]">{item.name}</span>
                      <span className="text-[11px] text-[#6E6E6E] ml-1.5">
                        {item.portionLabel ? `(${item.portionLabel})` : ''}
                        {item.quantity > 1 ? ` ×${item.quantity}` : ''}
                      </span>
                    </div>
                    <span className="font-bold text-[#451400] num-tabular">
                      {item.itemCal} cal
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Action Button Footer */}
        <div className="px-5 py-4 border-t border-[#E5E0DB] bg-[#FAF8F5] flex items-center justify-between safe-bottom">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center space-x-1.5 text-xs font-condensed font-bold uppercase tracking-wider text-[#451400] hover:bg-gray-100 bg-white px-4 py-2.5 rounded-[4px] border border-[#E5E0DB] shadow-2xs active:scale-95 transition-all cursor-pointer"
          >
            {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-[#451400] hover:bg-[#330E00] text-white px-6 py-2.5 rounded-[4px] font-condensed font-bold text-xs uppercase tracking-wider shadow-xs active:scale-98 transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
