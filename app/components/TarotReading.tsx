'use client';

import { useState, useEffect } from 'react';

interface TarotCard {
  name: string;
  symbol: string;
  meaning: string;
  interpretation: string;
  reversed: boolean;
}

interface CodeAnalysis {
  lines: number;
  functions: number;
  complexity: number;
  hasErrors: boolean;
  hasTodos: boolean;
  hasComments: boolean;
  nestingDepth: number;
  hasTypes: boolean;
  codeStyle: 'clean' | 'moderate' | 'chaotic';
}

interface TarotReadingProps {
  reading: {
    past: TarotCard;
    present: TarotCard;
    future: TarotCard;
    analysis: CodeAnalysis;
  };
  onReset: () => void;
}

export default function TarotReading({ reading, onReset }: TarotReadingProps) {
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  
  useEffect(() => {
    // Reveal cards one by one
    const timers = [
      setTimeout(() => setRevealedCards([0]), 500),
      setTimeout(() => setRevealedCards([0, 1]), 1500),
      setTimeout(() => setRevealedCards([0, 1, 2]), 2500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const cards = [
    { card: reading.past, position: 'The Past', description: 'What shaped this code' },
    { card: reading.present, position: 'The Present', description: 'The current state' },
    { card: reading.future, position: 'The Future', description: 'What awaits' },
  ];

  return (
    <div className="space-y-8">
      {/* Cards Display */}
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`transform transition-all duration-700 ${
              revealedCards.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="text-center mb-3">
              <span className="text-purple-300 text-sm font-medium uppercase tracking-wider">
                {item.position}
              </span>
              <p className="text-purple-400/60 text-xs">{item.description}</p>
            </div>
            
            <div className={`
              relative bg-gradient-to-b from-purple-900/80 to-indigo-900/80 
              rounded-2xl p-6 border-2 border-purple-500/50
              shadow-xl shadow-purple-900/50
              ${item.card.reversed ? 'rotate-180' : ''}
              transition-transform duration-500
            `}>
              {/* Card Content (counter-rotate if reversed) */}
              <div className={item.card.reversed ? 'rotate-180' : ''}>
                <div className="text-6xl text-center mb-4">
                  {item.card.symbol}
                </div>
                
                <h3 className="text-xl font-bold text-center text-white mb-2">
                  {item.card.name}
                  {item.card.reversed && (
                    <span className="block text-sm text-pink-400 font-normal">
                      (Reversed)
                    </span>
                  )}
                </h3>
                
                <p className="text-purple-200/80 text-sm text-center mb-4 italic">
                  {item.card.meaning}
                </p>
                
                <div className="border-t border-purple-500/30 pt-4">
                  <p className="text-purple-100 text-sm leading-relaxed">
                    {item.card.interpretation}
                  </p>
                </div>
              </div>
              
              {/* Decorative corners */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-purple-400/50 rounded-tl" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-purple-400/50 rounded-tr" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-purple-400/50 rounded-bl" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-purple-400/50 rounded-br" />
            </div>
          </div>
        ))}
      </div>
      
      {/* Analysis Summary */}
      {revealedCards.length === 3 && (
        <div className="mt-12 animate-fade-in">
          <div className="bg-purple-900/40 rounded-2xl p-6 border border-purple-500/30">
            <h3 className="text-xl font-bold text-center text-purple-200 mb-4">
              ✨ The Spirits&apos; Analysis ✨
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-100">{reading.analysis.lines}</div>
                <div className="text-purple-300/70 text-xs">Lines of Destiny</div>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-100">{reading.analysis.functions}</div>
                <div className="text-purple-300/70 text-xs">Magical Functions</div>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-100">{reading.analysis.complexity}</div>
                <div className="text-purple-300/70 text-xs">Complexity Score</div>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-100">
                  {reading.analysis.codeStyle === 'clean' ? '☀️' : 
                   reading.analysis.codeStyle === 'moderate' ? '⛅' : '🌪️'}
                </div>
                <div className="text-purple-300/70 text-xs">Code Aura</div>
              </div>
            </div>
            
            <div className="mt-4 text-center text-purple-200/70 text-sm">
              {reading.analysis.hasTypes && <span className="mx-2">🔷 Type-Safe</span>}
              {reading.analysis.hasComments && <span className="mx-2">📝 Documented</span>}
              {reading.analysis.hasTodos && <span className="mx-2">📌 Has TODOs</span>}
              {reading.analysis.hasErrors && <span className="mx-2">⚠️ Error Handling</span>}
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button
              onClick={onReset}
              className="px-6 py-3 bg-purple-800/50 hover:bg-purple-700/50 border border-purple-500/50 rounded-full text-purple-200 transition-all duration-300 hover:scale-105"
            >
              🔄 Draw Another Reading
            </button>
          </div>
        </div>
      )}
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
