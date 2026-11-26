import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Flame, Dumbbell, ShieldCheck } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: "How many calories are in a typical CAVA bowl?",
    a: "An average CAVA bowl contains between 650 and 850 calories. A lighter greens-based bowl (SuperGreens, grilled chicken, fresh toppings, and light vinaigrette) can be under 500 calories, while a grain bowl with multiple dips, braised lamb, and creamy tahini dressing can exceed 1,000 calories."
  },
  {
    q: "What is the lowest calorie base at CAVA?",
    a: "Splendid Greens (15 cal) and SuperGreens (20 cal) are the lowest calorie bases. If you want grain bases, Brown Rice (240 cal) and Saffron Basmati Rice (290 cal) can also be split in half (120–145 cal) using our calculator."
  },
  {
    q: "What is the highest protein meat option at CAVA?",
    a: "Grilled Chicken provides the highest protein at 34g protein and 250 calories. Harissa Honey Chicken follows closely with 26g protein and 260 calories. Braised Lamb offers 22g protein for 240 calories."
  },
  {
    q: "How many calories are in CAVA Crazy Feta®?",
    a: "CAVA Crazy Feta® contains 90 calories, 8g of total fat, 2g of carbohydrates, and 3g of protein per serving. It is made from jalapeño-infused whipped feta cheese."
  },
  {
    q: "Does CAVA have an official interactive calorie calculator?",
    a: "CAVA provides an official static Nutrition & Allergen PDF guide, but does not provide an interactive real-time calculator on their website. This independent calculator compiles official publicly distributed CAVA nutrition data into a live Chipotle-style builder."
  }
];

export default function CavaFaq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="mt-14 mb-8 bg-[#FAF8F5] border border-[#E5E0DB] rounded-lg p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-center space-x-2.5 text-[#451400] mb-2">
        <HelpCircle size={22} className="text-[#8B572A]" />
        <h2 className="font-condensed font-black text-2xl sm:text-3xl uppercase tracking-tight">
          CAVA Nutrition & Calorie FAQ
        </h2>
      </div>
      <p className="text-xs text-[#6E6E6E] mb-6 max-w-2xl">
        Quick nutritional facts and answers to help you calculate and plan your custom CAVA bowl for healthy eating, weight loss, or macro tracking.
      </p>

      {/* Accordion FAQ Items */}
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white border border-[#E5E0DB] rounded-md overflow-hidden transition-all"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="font-sans font-bold text-xs sm:text-sm text-[#2B110B]">
                  {item.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[#8B572A] transform transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs text-[#555] leading-relaxed border-t border-gray-100 font-sans">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Macro Cheat Sheet Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-[#E5E0DB] text-xs">
        <div className="flex items-center space-x-2 bg-white p-3 rounded border border-[#E5E0DB]">
          <Flame size={16} className="text-[#8C1D24] flex-shrink-0" />
          <div>
            <span className="font-bold text-[#2B110B] block">Lowest Calorie Base</span>
            <span className="text-[#6E6E6E] text-[11px]">Splendid Greens (15 cal)</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-white p-3 rounded border border-[#E5E0DB]">
          <Dumbbell size={16} className="text-[#2E6B34] flex-shrink-0" />
          <div>
            <span className="font-bold text-[#2B110B] block">Highest Protein</span>
            <span className="text-[#6E6E6E] text-[11px]">Grilled Chicken (34g protein)</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-white p-3 rounded border border-[#E5E0DB]">
          <ShieldCheck size={16} className="text-[#D9822B] flex-shrink-0" />
          <div>
            <span className="font-bold text-[#2B110B] block">Official Data</span>
            <span className="text-[#6E6E6E] text-[11px]">Official CAVA Nutrition Guide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
