'use client';

interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
  onSubmit: () => void;
}

export default function CodeInput({ code, setCode, onSubmit }: CodeInputProps) {
  return (
    <div className="space-y-6">
      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here to receive a mystical reading..."
          className="w-full h-64 p-4 bg-purple-900/30 border-2 border-purple-500/50 rounded-xl 
                     text-purple-100 placeholder-purple-400/50 font-mono text-sm
                     focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30
                     transition-all duration-300"
        />
        <div className="absolute bottom-3 right-3 text-purple-400/50 text-xs">
          {code.split('\n').length} lines
        </div>
      </div>
      
      <div className="text-center">
        <button
          onClick={onSubmit}
          disabled={!code.trim()}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 
                     rounded-full text-lg font-semibold text-white shadow-lg
                     hover:shadow-purple-500/50 hover:scale-105 
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                     transition-all duration-300 group"
        >
          <span className="flex items-center gap-3">
            <span className="text-2xl group-hover:animate-pulse">🔮</span>
            Draw the Cards
            <span className="text-2xl group-hover:animate-pulse">🔮</span>
          </span>
        </button>
      </div>
      
      <div className="text-center text-purple-300/60 text-sm">
        <p>The cards will reveal your code&apos;s past, present, and future</p>
      </div>
    </div>
  );
}
