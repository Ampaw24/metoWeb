// components/Features.tsx
// Cards and text come from constants/content.ts
// To add a new card, just add an item to FEATURES.cards in content.ts

import { FEATURES } from "../constants/content";

export default function Features() {
  return (
    <section id="features" className="bg-gray-900 py-20 px-6">
      <h2 className="text-center text-3xl font-bold mb-12">
        {FEATURES.heading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Loop through each card in content.ts and render it */}
        {FEATURES.cards.map((card) => (
          <div key={card.title} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="text-3xl mb-4">{card.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
            <p className="text-gray-400 text-sm">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
