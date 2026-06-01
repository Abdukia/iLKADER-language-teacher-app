import React, { useState, useEffect } from 'react';
import { Lesson, SpellingChallenge } from '../types';
import { AlertCircle, CheckCircle2, RotateCcw, Volume2, Sparkles, BookOpen, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

interface SpellingViewProps {
  lesson: Lesson;
  onCompleteSpelling: () => void;
}

export default function SpellingView({ lesson, onCompleteSpelling }: SpellingViewProps) {
  const challenges = lesson.spellingList || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedWord, setTypedWord] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [scrambledPool, setScrambledPool] = useState<string[]>([]);

  const activeChallenge: SpellingChallenge | undefined = challenges[currentIdx];

  // Refresh scrambled letters pool when challenge index shifts
  useEffect(() => {
    if (activeChallenge) {
      const letters = activeChallenge.wordToSpell.toUpperCase().split('');
      // Shuffled
      const shuffled = [...letters].sort(() => Math.random() - 0.5);
      setScrambledPool(shuffled);
      setTypedWord('');
      setIsCorrect(null);
      setHintsUsed(0);
    }
  }, [currentIdx, activeChallenge]);

  if (challenges.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-[#E6E4DF] text-center space-y-4 shadow-xs animate-fade-in">
        <BookOpen className="h-12 w-12 text-[#997B00] mx-auto opacity-70" />
        <h3 className="text-sm font-bold text-gray-800 font-display">ምንም የፊደል አጻጻፍ ልምምድ የለም (No Spelling List)</h3>
        <p className="text-xs text-gray-500 font-ethiopic leading-relaxed max-w-sm mx-auto">
          ለዚህ ምዕራፍ የተለየ የፊደል መለማመጃ ቃላት ዝርዝር እስካሁን አልተዘጋጀም።
        </p>
      </div>
    );
  }

  const handleCharClick = (char: string) => {
    if (isCorrect) return;
    setTypedWord(prev => prev + char);
  };

  const handleBackspace = () => {
    if (isCorrect) return;
    setTypedWord(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (isCorrect) return;
    setTypedWord('');
    setIsCorrect(null);
  };

  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleVerify = () => {
    if (!activeChallenge) return;
    const cleanProposed = typedWord.trim().toUpperCase();
    const cleanTarget = activeChallenge.wordToSpell.trim().toUpperCase();
    
    if (cleanProposed === cleanTarget) {
      setIsCorrect(true);
      speakWord(cleanTarget);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < challenges.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      onCompleteSpelling();
    }
  };

  const handleHint = () => {
    if (!activeChallenge) return;
    setHintsUsed(prev => prev + 1);
    const target = activeChallenge.wordToSpell.toUpperCase();
    // Fill correct up to current hint count
    setTypedWord(target.slice(0, hintsUsed + 1));
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs animate-fade-in">
      {/* Header */}
      <div className="p-5 border-b border-[#E6E4DF] bg-linear-to-r from-teal-50/10 to-[#F9F8F6] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-teal-50 text-[#008855] rounded-xl border border-teal-100">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Spelling Drill (የፊደል አጻጻፍ እና ቃላት)</h3>
            <p className="text-[10px] text-gray-400 font-mono">CHALLENGE {currentIdx + 1} OF {challenges.length}</p>
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold bg-[#FFCD00]/15 text-[#997B00] px-3 py-1 rounded-full border border-[#FFCD00]/20">
          SPARK PROGRESS
        </span>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Guidance Prompt */}
        <div className="bg-[#F9F8F6] p-5 rounded-2xl border border-[#E6E4DF] text-center space-y-2">
          <span className="text-[9px] font-mono text-gray-400 font-bold block uppercase tracking-wider">MEANING clue &amharic; description</span>
          <h4 className="text-lg font-bold text-gray-900 font-ethiopic">
            "{activeChallenge?.clue}"
          </h4>
          <p className="text-xs text-slate-500 font-display italic">
            {activeChallenge?.clueTranslation}
          </p>
        </div>

        {/* Input Block */}
        <div className="space-y-3">
          <label className="text-[10px] font-mono tracking-wider font-semibold text-gray-400 block uppercase">WRITE THE ENGLISH WORD</label>
          
          <div className="relative">
            <input
              type="text"
              value={typedWord}
              onChange={(e) => setTypedWord(e.target.value.toUpperCase())}
              disabled={isCorrect === true}
              className={`w-full p-4.5 pr-12 text-center text-lg font-mono font-bold tracking-widest rounded-2xl border-3 focus:outline-hidden transition duration-150 ${
                isCorrect === true 
                  ? 'border-green-600 bg-green-50/60 text-green-950' 
                  : isCorrect === false
                    ? 'border-red-500 bg-red-50 text-red-950 focus:ring-2 focus:ring-red-400'
                    : 'border-[#E6E4DF] bg-white focus:ring-2 focus:ring-[#008855]'
              }`}
              placeholder="TYPE OR TAP WORDS BELOW"
            />
            {typedWord.length > 0 && isCorrect !== true && (
              <button
                onClick={handleBackspace}
                className="absolute right-3.5 top-3.5 h-10 px-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs rounded-xl transition cursor-pointer"
                title="እርማት"
              >
                ⌫
              </button>
            )}
          </div>
        </div>

        {/* Character Pool Helpers */}
        {isCorrect !== true && scrambledPool.length > 0 && (
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase block">AVAILABLE LETTER TILES</span>
            <div className="flex flex-wrap gap-2 justify-center">
              {scrambledPool.map((char, index) => (
                <button
                  key={`${char}-${index}`}
                  onClick={() => handleCharClick(char)}
                  className="w-10 h-10 select-none bg-gray-50 hover:bg-white text-gray-800 hover:text-[#008855] border border-[#E6E4DF] hover:border-[#008855]/30 shadow-xs font-mono font-bold text-sm rounded-xl transition transform active:scale-90 cursor-pointer flex items-center justify-center"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Validation Advice Alert */}
        {isCorrect === true && (
          <div className="p-4 bg-green-50 border border-green-200 text-emerald-950 rounded-2xl flex gap-3 animate-fade-in">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold font-ethiopic">ድንቅ ነው! በትክክል ጽፈዋል። (Correct Spelling!)</p>
              <p className="text-xs text-emerald-800 mt-1">
                The word <strong className="font-mono text-sm">"{activeChallenge?.wordToSpell}"</strong> translates perfectly to "{activeChallenge?.clue}".
              </p>
              <button
                onClick={() => speakWord(activeChallenge?.wordToSpell || '')}
                className="mt-3 py-1 px-3 bg-[#008855]/10 text-[#008855] border border-[#008855]/20 text-[11px] font-bold rounded-xl flex items-center gap-1 hover:bg-[#008855]/20 transition cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>ድምፅ በትክክል አጫውት</span>
              </button>
            </div>
          </div>
        )}

        {isCorrect === false && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-950 rounded-2xl flex gap-3 animate-fade-in">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold font-ethiopic">የፊደል አጻጻፍ ስህተት አለበት። (Incorrect)</p>
              <p className="text-xs text-red-800/90 mt-1">
                ፊደላቱን በደንብ አስተውለው ይደግሙ። እርዳታ ካስፈለገዎት "እገዛ (Hint)" የሚለውን ይጫኑ።
              </p>
            </div>
          </div>
        )}

        {/* Spelling Controls */}
        <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-[#E6E4DF]">
          {isCorrect !== true ? (
            <>
              <button
                onClick={handleHint}
                className="px-4 py-2.5 border border-[#E6E4DF] text-gray-600 hover:bg-gray-50 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer active:scale-98"
              >
                💡 <span className="font-ethiopic">በከፊል አግዝ ({hintsUsed} hints)</span>
              </button>
              <button
                onClick={handleClear}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer active:scale-98"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="font-ethiopic">አጽዳ</span>
              </button>
              <button
                onClick={handleVerify}
                disabled={typedWord.length === 0}
                className="grow py-2.5 bg-[#008855] hover:bg-[#00774a] text-white rounded-xl font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                <span>አረጋግጥ (Verify spelling)</span>
              </button>
            </>
          ) : (
            <button
              onClick={handleNext}
              className="grow py-3 bg-[#1A1A1A] hover:bg-black text-white rounded-2xl font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              <span>
                {currentIdx + 1 < challenges.length ? 'ቀጣይ ቃል (Next Word)' : 'ሁሉንም ጨርስ (Finish spelling drill)'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
