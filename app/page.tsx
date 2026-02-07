'use client';

import { useState } from 'react';
import TarotReading from './components/TarotReading';
import CodeInput from './components/CodeInput';

export default function Home() {
  const [code, setCode] = useState('');
  const [reading, setReading] = useState<null | {
    past: TarotCard;
    present: TarotCard;
    future: TarotCard;
    analysis: CodeAnalysis;
  }>(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const handleSubmit = () => {
    if (!code.trim()) return;
    setIsRevealing(true);
    
    // Analyze code and generate reading
    const analysis = analyzeCode(code);
    const cards = drawCards(analysis);
    
    // Dramatic reveal delay
    setTimeout(() => {
      setReading(cards);
      setIsRevealing(false);
    }, 2000);
  };

  const handleReset = () => {
    setReading(null);
    setCode('');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-950 via-indigo-950 to-black text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="stars"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            🔮 Code Tarot
          </h1>
          <p className="text-xl text-purple-200 opacity-80">
            Peer into the mystical essence of your code
          </p>
        </header>

        {!reading && !isRevealing && (
          <CodeInput 
            code={code} 
            setCode={setCode} 
            onSubmit={handleSubmit} 
          />
        )}

        {isRevealing && (
          <div className="text-center py-20">
            <div className="inline-block animate-pulse">
              <div className="text-6xl mb-6">🔮</div>
              <p className="text-2xl text-purple-300 font-serif italic">
                The cards are being drawn...
              </p>
              <div className="mt-6 flex justify-center gap-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-20 h-32 bg-purple-800/50 rounded-lg border-2 border-purple-500/50 animate-bounce"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {reading && (
          <TarotReading 
            reading={reading} 
            onReset={handleReset} 
          />
        )}

        <footer className="text-center mt-16 text-purple-400/60 text-sm">
          <p>Built by Henry the Great 🗿</p>
          <p className="mt-1">For entertainment purposes only. Your code&apos;s destiny is in your hands.</p>
        </footer>
      </div>

      <style jsx>{`
        .stars {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 90px 40px, white, transparent),
            radial-gradient(2px 2px at 160px 120px, rgba(255,255,255,0.9), transparent),
            radial-gradient(1px 1px at 230px 80px, white, transparent),
            radial-gradient(2px 2px at 300px 150px, rgba(255,255,255,0.7), transparent),
            radial-gradient(1px 1px at 370px 50px, white, transparent),
            radial-gradient(2px 2px at 450px 180px, rgba(255,255,255,0.8), transparent);
          background-size: 500px 200px;
          animation: twinkle 5s ease-in-out infinite;
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </main>
  );
}

// Types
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

// Analysis function
function analyzeCode(code: string): CodeAnalysis {
  const lines = code.split('\n').length;
  const functionMatches = code.match(/function\s+\w+|const\s+\w+\s*=\s*(\(|async\s*\()|=>\s*{/g) || [];
  const functions = functionMatches.length;
  
  // Check for complexity indicators
  const ifCount = (code.match(/\bif\b/g) || []).length;
  const loopCount = (code.match(/\b(for|while|forEach|map|reduce)\b/g) || []).length;
  const complexity = ifCount + loopCount * 2;
  
  // Check for issues
  const hasErrors = /error|Error|throw|catch|exception/i.test(code);
  const hasTodos = /TODO|FIXME|HACK|XXX/i.test(code);
  const hasComments = /\/\/|\/\*|\*\/|#/.test(code);
  
  // Nesting depth (rough estimate)
  let maxNesting = 0;
  let currentNesting = 0;
  for (const char of code) {
    if (char === '{') currentNesting++;
    if (char === '}') currentNesting--;
    maxNesting = Math.max(maxNesting, currentNesting);
  }
  
  // Types check
  const hasTypes = /:\s*(string|number|boolean|any|void|Promise|Array|Object|\w+\[\])/i.test(code);
  
  // Overall style
  const codeStyle = maxNesting > 5 || complexity > 10 ? 'chaotic' : 
                    maxNesting > 3 || complexity > 5 ? 'moderate' : 'clean';
  
  return {
    lines,
    functions,
    complexity,
    hasErrors,
    hasTodos,
    hasComments,
    nestingDepth: maxNesting,
    hasTypes,
    codeStyle
  };
}

// Tarot deck
const MAJOR_ARCANA: Omit<TarotCard, 'interpretation' | 'reversed'>[] = [
  { name: 'The Fool', symbol: '🃏', meaning: 'New beginnings, innocence, spontaneity' },
  { name: 'The Magician', symbol: '🎩', meaning: 'Skill, power, manifestation' },
  { name: 'The High Priestess', symbol: '🌙', meaning: 'Intuition, mystery, inner knowledge' },
  { name: 'The Empress', symbol: '👑', meaning: 'Abundance, creativity, nurturing' },
  { name: 'The Emperor', symbol: '⚔️', meaning: 'Authority, structure, control' },
  { name: 'The Hierophant', symbol: '📜', meaning: 'Tradition, conformity, institutions' },
  { name: 'The Lovers', symbol: '💕', meaning: 'Union, harmony, relationships' },
  { name: 'The Chariot', symbol: '🏎️', meaning: 'Willpower, determination, victory' },
  { name: 'Strength', symbol: '🦁', meaning: 'Courage, patience, inner strength' },
  { name: 'The Hermit', symbol: '🔦', meaning: 'Introspection, solitude, guidance' },
  { name: 'Wheel of Fortune', symbol: '🎡', meaning: 'Cycles, fate, turning points' },
  { name: 'Justice', symbol: '⚖️', meaning: 'Fairness, truth, law' },
  { name: 'The Hanged Man', symbol: '🙃', meaning: 'Suspension, letting go, new perspective' },
  { name: 'Death', symbol: '💀', meaning: 'Endings, transformation, transition' },
  { name: 'Temperance', symbol: '🏺', meaning: 'Balance, moderation, patience' },
  { name: 'The Devil', symbol: '😈', meaning: 'Bondage, materialism, shadow self' },
  { name: 'The Tower', symbol: '🗼', meaning: 'Sudden change, upheaval, revelation' },
  { name: 'The Star', symbol: '⭐', meaning: 'Hope, inspiration, serenity' },
  { name: 'The Moon', symbol: '🌕', meaning: 'Illusion, fear, subconscious' },
  { name: 'The Sun', symbol: '☀️', meaning: 'Success, vitality, joy' },
  { name: 'Judgement', symbol: '📯', meaning: 'Rebirth, reflection, reckoning' },
  { name: 'The World', symbol: '🌍', meaning: 'Completion, accomplishment, travel' },
];

// Card drawing with code-based interpretations
function drawCards(analysis: CodeAnalysis): {
  past: TarotCard;
  present: TarotCard;
  future: TarotCard;
  analysis: CodeAnalysis;
} {
  // Use code characteristics to influence card selection (but with randomness)
  const seed = analysis.lines + analysis.functions * 7 + analysis.complexity * 13;
  
  const getCard = (position: 'past' | 'present' | 'future', offset: number): TarotCard => {
    const cardIndex = (seed + offset + Math.floor(Math.random() * 5)) % MAJOR_ARCANA.length;
    const baseCard = MAJOR_ARCANA[cardIndex];
    const reversed = Math.random() > 0.7;
    
    return {
      ...baseCard,
      reversed,
      interpretation: generateInterpretation(baseCard.name, position, analysis, reversed)
    };
  };
  
  return {
    past: getCard('past', 0),
    present: getCard('present', 7),
    future: getCard('future', 14),
    analysis
  };
}

function generateInterpretation(
  cardName: string, 
  position: 'past' | 'present' | 'future',
  analysis: CodeAnalysis,
  reversed: boolean
): string {
  const interpretations: Record<string, Record<string, string[]>> = {
    'The Fool': {
      past: [
        'This code began with innocent optimism, perhaps a fresh project born from excitement.',
        'The journey started with bold experimentation, unburdened by legacy constraints.'
      ],
      present: [
        'You stand at a crossroads. The code shows signs of needing a new direction.',
        'Fresh possibilities await—consider refactoring with beginner\'s mind.'
      ],
      future: [
        'A complete rewrite may be in your destiny. Embrace the unknown.',
        'New frameworks and approaches will breathe life into this codebase.'
      ]
    },
    'The Magician': {
      past: [
        'Skilled hands crafted this code with purpose and intention.',
        'The foundations show mastery of the fundamental arts.'
      ],
      present: [
        `With ${analysis.functions} functions manifested, you wield significant power here.`,
        'All the tools are at your disposal—now is the time to act.'
      ],
      future: [
        'Your technical skills will unlock new capabilities in this code.',
        'Mastery awaits—keep honing your craft.'
      ]
    },
    'The Tower': {
      past: [
        'Previous iterations of this code may have faced catastrophic changes.',
        'A breaking change in the past shaped what you see today.'
      ],
      present: [
        analysis.hasErrors ? 'The error patterns suggest instability—tread carefully.' : 'Though stable now, the foundations could shift unexpectedly.',
        'Major refactoring energy surrounds this code.'
      ],
      future: [
        'A significant breaking change approaches. Prepare your tests.',
        'From destruction comes opportunity—be ready to rebuild better.'
      ]
    },
    'Death': {
      past: [
        'Old code has been laid to rest to make way for what exists now.',
        'Deprecated dependencies tell tales of transformation.'
      ],
      present: [
        analysis.hasTodos ? 'The TODOs and FIXMEs are markers of code ready for transformation.' : 'Something in this code is ready to be released.',
        'Let go of what no longer serves the codebase.'
      ],
      future: [
        'Significant transformation awaits—parts of this code will be reborn.',
        'The end of a major feature cycle approaches, bringing renewal.'
      ]
    },
    'The Hermit': {
      past: [
        'This code was written in solitude, perhaps during late night sessions.',
        'A lone developer\'s wisdom is embedded in these patterns.'
      ],
      present: [
        analysis.hasComments ? 'The comments illuminate the path for those who follow.' : 'More documentation would light the way for future travelers.',
        'Time for introspection—review the logic deeply.'
      ],
      future: [
        'Periods of deep focus will reveal hidden insights in this code.',
        'Seek wisdom in the documentation and tests.'
      ]
    },
    'The Sun': {
      past: [
        'This code was born from a place of joy and confidence.',
        'Successful deployments blessed its early days.'
      ],
      present: [
        analysis.codeStyle === 'clean' ? 'The code radiates clarity and purpose—well done!' : 'Clarity can still be achieved—the sun wants to shine through.',
        'Positive energy flows through these functions.'
      ],
      future: [
        'Success and recognition await this project.',
        'Bright days ahead—this code will flourish.'
      ]
    }
  };
  
  // Get specific interpretation or generate a generic one
  const cardInterps = interpretations[cardName]?.[position];
  if (cardInterps) {
    const interp = cardInterps[Math.floor(Math.random() * cardInterps.length)];
    return reversed ? `(Reversed) ${interp} However, obstacles may delay this outcome.` : interp;
  }
  
  // Generic interpretations based on position
  const genericInterps = {
    past: [
      'The origins of this code hold important lessons.',
      'Past decisions echo through the current architecture.',
      'What came before has shaped what now exists.'
    ],
    present: [
      `With ${analysis.lines} lines of destiny, this code carries significant weight.`,
      analysis.codeStyle === 'chaotic' ? 'The complexity speaks of ambitious intentions—or accumulated tech debt.' : 'The code finds itself in a state of balance.',
      'The present moment holds the key to understanding.'
    ],
    future: [
      'The path forward requires both courage and wisdom.',
      'New collaborators may shape this code\'s destiny.',
      'Tests and documentation will secure a prosperous future.'
    ]
  };
  
  const generic = genericInterps[position][Math.floor(Math.random() * genericInterps[position].length)];
  return reversed ? `(Reversed) ${generic} But reversed energies suggest complications.` : generic;
}
