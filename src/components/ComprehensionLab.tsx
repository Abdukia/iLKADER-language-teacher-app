import React, { useState } from 'react';
import { 
  Volume2, 
  BookOpen, 
  HelpCircle, 
  Play, 
  Pause, 
  Volume1, 
  Sparkles, 
  ArrowRight, 
  HelpCircle as QuestionIcon,
  Info
} from 'lucide-react';

interface InteractiveWord {
  englishWord: string;
  translationAmharic: string;
  pronunciationPhonetics: string;
  partOfSpeech: string;
  exampleSentence: string;
}

// Structured reader passage words mapping to enable single-tap absolute word lookup
const INTERACTIVE_GLOSSARY: Record<string, InteractiveWord> = {
  "mercat": { englishWord: "Mercato", translationAmharic: "መርካቶ (ትልቁ ገበያ)", pronunciationPhonetics: "/mərˈkɑːtoʊ/", partOfSpeech: "Noun", exampleSentence: "Mercato is a bustling bazaar." },
  "bustl": { englishWord: "Bustling", translationAmharic: "የሚጨናነቅ/የሚንቀጠቀጥ", pronunciationPhonetics: "/ˈbʌs.lɪŋ/", partOfSpeech: "Adjective", exampleSentence: "The market was bustling with life." },
  "trader": { englishWord: "Traders", translationAmharic: "ነጋዴዎች", pronunciationPhonetics: "/ˈtreɪ.dər/", partOfSpeech: "Noun Plural", exampleSentence: "Traders negotiate reasonable prices." },
  "sell": { englishWord: "Sell", translationAmharic: "ይሸጣሉ", pronunciationPhonetics: "/sɛl/", partOfSpeech: "Verb", exampleSentence: "They sell spices and grains." },
  "spic": { englishWord: "Spices", translationAmharic: "ቅመማ ቅመሞች", pronunciationPhonetics: "/ˈspaɪ.sɪz/", partOfSpeech: "Noun Plural", exampleSentence: "These fresh spices smell aromatic." },
  "grain": { englishWord: "Grains", translationAmharic: "እህሎች", pronunciationPhonetics: "/ɡreɪnz/", partOfSpeech: "Noun", exampleSentence: "Grains are essential for injera food." },
  "visitor": { englishWord: "Visitors", translationAmharic: "ጎብኚዎች/እንግዶች", pronunciationPhonetics: "/ˈvɪz.ɪ.tərz/", partOfSpeech: "Noun Plural", exampleSentence: "Many foreign visitors love Ethio coffee." },
  "coffe": { englishWord: "Coffee", translationAmharic: "ቡና", pronunciationPhonetics: "/ˈkɔː.fi/", partOfSpeech: "Noun", exampleSentence: "Ethiopian coffee is famous globally." },
  "friendli": { englishWord: "Friendly", translationAmharic: "ተግባቢ/ደግ", pronunciationPhonetics: "/ˈfrɛnd.li/", partOfSpeech: "Adjective", exampleSentence: "Habesha people are incredibly friendly." },
  "welcom": { englishWord: "Welcome", translationAmharic: "እንኳን ደህና መጡ ይላሉ", pronunciationPhonetics: "/ˈwɛl.kəm/", partOfSpeech: "Verb / Adj", exampleSentence: "They welcome travelers gladly." }
};

const LYRICS_CHALLENGES = [
  {
    id: 1,
    audioText: "I drink traditional coffee at the busy market.",
    scrambled: ["market", "busy", "coffee", "traditional"],
    blanksTemplate: "I drink _________ _________ at the _________ _________.",
    correctSequence: ["traditional", "coffee", "busy", "market"],
    clueAmharic: "በሚበዛው ገበያ ውስጥ ባህላዊ ቡና እጠጣለሁ።"
  },
  {
    id: 2,
    audioText: "She buys fresh yellow bananas from the vendor.",
    scrambled: ["bananas", "vendor", "fresh", "yellow"],
    blanksTemplate: "She buys _________ _________ _________ from the _________.",
    correctSequence: ["fresh", "yellow", "bananas", "vendor"],
    clueAmharic: "እሷ ከነጋዴው ትኩስ ቢጫ ሙዞችን ትገዛለች።"
  }
];

export default function ComprehensionLab() {
  const [activeSegment, setActiveSegment] = useState<'reading' | 'lyrics'>('reading');
  
  // Interactive Glossary States
  const [selectedWord, setSelectedWord] = useState<InteractiveWord | null>(null);
  
  // Lyrics Game States
  const [gameIndex, setGameIndex] = useState(0);
  const [userSelections, setUserSelections] = useState<string[]>([]);
  const [gameVerdict, setGameVerdict] = useState<'unsubmitted' | 'success' | 'failure'>('unsubmitted');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const activeLyrics = LYRICS_CHALLENGES[gameIndex];

  // Helper keyword parser to strip plurals/suffix so dictionary hits easily on tap
  const cleanWordForLookup = (raw: string): string => {
    const low = raw.toLowerCase().replace(/[^a-z]/g, "");
    if (low.startsWith("mercato")) return "mercat";
    if (low.startsWith("bustling")) return "bustl";
    if (low.startsWith("trader")) return "trader";
    if (low.startsWith("grain")) return "grain";
    if (low.startsWith("spice")) return "spic";
    if (low.startsWith("visitor")) return "visitor";
    if (low.startsWith("coffee")) return "coffe";
    if (low.startsWith("friendly")) return "friendli";
    if (low.startsWith("welcome")) return "welcom";
    if (low.startsWith("sell")) return "sell";
    return low;
  };

  // Speaks out the narrative or game clip at chosen natural speeds
  const playListeningAudio = (text: string, speedMod: number = 1.0) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = speedMod;
      
      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const STORY_PARAGRAPH = "Mercato is a bustling bazaar where traders sell fresh spices and grains on the street. All visitors enjoy coffee here. Friendly citizens welcome them warmly.";

  // Handle Clicking on Glossary Words
  const handleWordTap = (word: string) => {
    const key = cleanWordForLookup(word);
    const lookup = INTERACTIVE_GLOSSARY[key];
    if (lookup) {
      setSelectedWord(lookup);
    } else {
      // Build dummy fallback lookup in real time so NO double tap ever fails!
      setSelectedWord({
        englishWord: word.replace(/[^a-zA-Z]/g, ""),
        translationAmharic: `ተርጉም፡ "${word}" (ከተመዘገቡት ወርቅ ቃላት ውጪ)`,
        pronunciationPhonetics: `/${word.toLowerCase().slice(0,4)}.../`,
        partOfSpeech: "Vocabulary Word",
        exampleSentence: `Practice writing a contextual sentence with "${word}".`
      });
    }
  };

  // Lyrics Game actions
  const handleChooseWord = (word: string) => {
    if (userSelections.includes(word)) {
      setUserSelections(prev => prev.filter(w => w !== word));
    } else {
      if (userSelections.length < activeLyrics.correctSequence.length) {
        setUserSelections(prev => [...prev, word]);
      }
    }
  };

  const handleCheckLyrics = () => {
    const isCorrect = JSON.stringify(userSelections) === JSON.stringify(activeLyrics.correctSequence);
    if (isCorrect) {
      setGameVerdict('success');
      // Add XP points reward
      const savedXp = localStorage.getItem('ilkader_scores_xp');
      const curXp = savedXp ? parseInt(savedXp, 10) : 100;
      localStorage.setItem('ilkader_scores_xp', String(curXp + 35));
    } else {
      setGameVerdict('failure');
    }
  };

  const handleNextLyrics = () => {
    setUserSelections([]);
    setGameVerdict('unsubmitted');
    setGameIndex((gameIndex + 1) % LYRICS_CHALLENGES.length);
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Visual Navigation switcher panel */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden p-2.5 flex gap-2">
        <button
          onClick={() => {
            setActiveSegment('reading');
            setSelectedWord(null);
          }}
          className={`grow py-3 px-5 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSegment === 'reading' 
              ? 'bg-[#008855] text-white shadow-xs' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="font-display">Reading Reader & Glossary (የንባብ ግንዛቤ)</span>
        </button>

        <button
          onClick={() => {
            setActiveSegment('lyrics');
            setUserSelections([]);
            setGameVerdict('unsubmitted');
          }}
          className={`grow py-3 px-5 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSegment === 'lyrics' 
              ? 'bg-[#008855] text-white shadow-xs' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Volume2 className="h-4 w-4" />
          <span className="font-display">Lyrics Training Game (የማዳመጥ ፈተና)</span>
        </button>
      </div>

      {activeSegment === 'reading' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Narrative interactive body */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-[#E6E4DF] p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4 border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[9.5px] font-mono tracking-wider font-bold text-[#008855] uppercase block">LEVEL ELEM READING (አንብቦ መረዳት)</span>
                  <h4 className="text-sm font-bold text-gray-800 font-display">A Journey through Mercato (የመርካቶ ጉብኝት)</h4>
                </div>
                
                {/* Narrator audio speech Synthesis trigger */}
                <button
                  onClick={() => playListeningAudio(STORY_PARAGRAPH, 0.9)}
                  className="px-3.5 py-1.5 bg-[#FAF9F6] border border-[#E6E4DF] hover:border-gray-300 text-gray-700 text-[11px] font-bold rounded-xl flex items-center gap-1.5 select-none cursor-pointer transition"
                >
                  <Volume2 className={`h-4 w-4 ${isPlayingAudio ? 'text-[#008855] animate-bounce' : ''}`} />
                  <span>{isPlayingAudio ? 'Reading out...' : 'Narrate Story'}</span>
                </button>
              </div>

              {/* Informative instruction call */}
              <p className="text-xs text-gray-400 font-ethiopic leading-normal leading-relaxed">
                👉 <strong>ጠቃሚ መመሪያ፦</strong> ከታች ባለው ዓንቀጽ ውስጥ አጠራራቸውንና ትርጉማቸውን ለማወቅ የሚሹትን <u>ማንኛውንም ቃል</u> በእጅዎ ይጫኑት!
              </p>

              {/* Interactive Paragraph Rendering */}
              <div className="p-5 bg-[#FAF9F6] border border-gray-150 rounded-2xl leading-loose tracking-wide text-slate-800 text-sm font-medium">
                {STORY_PARAGRAPH.split(" ").map((w, idx) => {
                  const cleaned = w.replace(/[.,]/g, "").toLowerCase();
                  const isGoldWord = ["mercato", "bustling", "traders", "sell", "spices", "grains", "visitors", "coffee", "friendly", "welcome"].includes(cleaned);
                  return (
                    <span
                      key={idx}
                      onClick={() => handleWordTap(w)}
                      className={`inline-block mx-1 my-0.5 px-1 rounded-sm cursor-pointer select-none transition ${
                        isGoldWord 
                          ? 'text-[#008855] font-black border-b-2 border-emerald-300 hover:bg-[#F0F7F4]' 
                          : 'hover:bg-amber-100 hover:text-amber-900 border-b border-dotted border-gray-300'
                      }`}
                      title="Click word to translate instantly!"
                    >
                      {w}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100/50 flex gap-2 items-start text-xs text-emerald-950">
              <Sparkles className="h-4.5 w-4.5 text-[#008855] shrink-0 mt-0.5" />
              <p className="font-ethiopic leading-relaxed">
                የተመረጡት አረንጓዴ የሰመሩባቸው ቃላት በ iLKADER ልዩ መዝገበ-ቃላት የተመዘገቡ ወርቅ ቃላት ሲሆኑ ሌሎቹንም ቃላት ቢጫኑ ሰዋስውና ትርጉማቸውን ያሳያሉ።
              </p>
            </div>
          </div>

          {/* Translation popover context on tap */}
          <div className="lg:col-span-1 bg-white rounded-3xl border border-[#E6E4DF] p-5 flex flex-col justify-between">
            {selectedWord ? (
              <div className="space-y-4 animate-fade-in">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] font-mono text-gray-400 font-bold uppercase tracking-wider block">TAP TRANSLATED MATCH</span>
                    <h5 className="text-lg font-black text-slate-800 font-display tracking-tight mt-0.5">{selectedWord.englishWord}</h5>
                  </div>
                  <span className="text-[10px] bg-[#FAF9F6] text-slate-600 border border-gray-200 px-2 py-0.5 rounded-lg font-mono">
                    {selectedWord.partOfSpeech}
                  </span>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-400 font-mono">PHONETICS IPA</p>
                    <p className="text-xs font-mono font-bold text-[#008855]">{selectedWord.pronunciationPhonetics}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-400 font-mono">AMHARIC MEANING (ትርጉም)</p>
                    <p className="text-xs font-bold text-amber-950 font-ethiopic">{selectedWord.translationAmharic}</p>
                  </div>

                  <div className="space-y-1 p-3 bg-gray-50 rounded-xl border border-gray-150">
                    <p className="text-[9px] text-[#008855] font-mono font-bold">EXAMPLE USAGE SENTENCE</p>
                    <p className="text-[11.5px] italic text-gray-600 font-medium font-display leading-relaxed">
                      "{selectedWord.exampleSentence}"
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => playListeningAudio(selectedWord.englishWord, 0.8)}
                  className="w-full py-2.5 px-3 bg-[#FAF9F6] hover:bg-gray-100 border border-gray-150 text-gray-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition select-none cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Listen Word Accent</span>
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="h-14 w-14 bg-gray-50 border border-gray-150 rounded-2xl flex items-center justify-center text-xl shadow-xs text-gray-400">
                  📖
                </div>
                <h5 className="text-xs font-bold text-gray-800 font-display uppercase tracking-wider">የቃላት መፍቻ ሳጥን (Glossary Ready)</h5>
                <p className="text-xs text-gray-400 font-ethiopic leading-normal">
                  በግራ በኩል ባለው ዓረፍተ ነገር ውስጥ ማንኛውንም ቃል ሲጫኑ ተርጓሚው እዚህ ጋር ሙሉ መረጃ ያሳያል።
                </p>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Lyrics fill-in-the-blank phonetic training module */
        <div className="bg-white rounded-3xl border border-[#E6E4DF] p-6 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-4 gap-3">
            <div>
              <span className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">LISTENING & LYRICS PRACTICE</span>
              <h4 className="text-sm font-bold text-gray-800 font-display mt-0.5">Phonetic Word Recognition (የማዳመጥ ሙከራ ጨዋታ)</h4>
            </div>

            {/* Natural Speed Speech block */}
            <button
              onClick={() => playListeningAudio(activeLyrics.audioText, 0.95)}
              className="py-3 px-5 bg-[#008855] text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-xs cursor-pointer select-none transition hover:bg-[#00774a]"
            >
              <Volume2 className={`h-4 w-4 ${isPlayingAudio ? 'animate-ping' : ''}`} />
              <span>{isPlayingAudio ? 'Speaking natural voice...' : 'Play Clip at Natural Speed (ድምጽ ጨውት)'}</span>
            </button>
          </div>

          <div className="p-5 bg-[#FAF9F6] border border-[#E6E4DF] rounded-2xl space-y-4">
            <span className="text-[9.5px] font-mono text-amber-700 font-bold uppercase tracking-wide block">AMHARIC CLUE SENTENCE (የአማርኛ ፍንጭ)</span>
            <p className="text-sm font-medium font-ethiopic text-amber-900">
              "{activeLyrics.clueAmharic}"
            </p>
          </div>

          {/* Template filling layout progress */}
          <div className="space-y-3">
            <span className="text-[10.5px] font-mono text-gray-400 font-bold uppercase block">COMPLETE THE LACKING ENGLISH WORDS:</span>
            
            {/* Template showing blanks or selected answers */}
            <div className="p-6 bg-white border-2 border-dashed border-gray-200 rounded-2xl text-center flex flex-wrap gap-2.5 justify-center items-center">
              {activeLyrics.blanksTemplate.split(" ").map((w, idx) => {
                if (w.includes("________")) {
                  // Count which blank this is
                  const blankIdx = activeLyrics.blanksTemplate.split(" ").slice(0, idx + 1).filter(word => word.includes("________")).length - 1;
                  const chosen = userSelections[blankIdx];
                  
                  return (
                    <div 
                      key={idx} 
                      className={`h-9 px-3.5 border rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                        chosen 
                          ? 'bg-[#F0F7F4] border-[#008855] text-[#008855]' 
                          : 'bg-gray-50 border-gray-300 text-gray-300 w-24'
                      }`}
                    >
                      {chosen || `Blank ${blankIdx + 1}`}
                    </div>
                  );
                }
                return (
                  <span key={idx} className="text-sm font-extrabold text-slate-700 font-display">
                    {w}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Interactive options grid */}
          <div className="space-y-3">
            <span className="text-[9px] font-mono text-gray-450 font-bold uppercase block">CLICK TO ASSIGN TARGET KEYWORDS:</span>
            <div className="flex flex-wrap gap-2">
              {activeLyrics.scrambled.map((word, idx) => {
                const isSelected = userSelections.includes(word);
                const orderIndex = userSelections.indexOf(word);
                return (
                  <button
                    key={idx}
                    onClick={() => handleChooseWord(word)}
                    className={`px-4.5 py-2.5 rounded-xl text-xs font-bold border transition duration-150 cursor-pointer flex items-center gap-1 px-3 ${
                      isSelected 
                        ? 'bg-[#008855] text-white border-transparent' 
                        : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span>{word}</span>
                    {isSelected && (
                      <span className="font-mono text-[8px] bg-white/20 px-1 rounded-full">{orderIndex + 1}</span>
                    )}
                  </button>
                );
              })}

              {userSelections.length > 0 && (
                <button
                  onClick={() => setUserSelections([])}
                  className="px-3.5 py-2.5 border border-red-150 text-red-500 hover:bg-red-50 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Clear Selection
                </button>
              )}
            </div>
          </div>

          {/* Submission bar */}
          {gameVerdict === 'unsubmitted' ? (
            <button
              onClick={handleCheckLyrics}
              disabled={userSelections.length < activeLyrics.correctSequence.length}
              className="w-full py-3.5 px-4 bg-[#008855] hover:bg-[#00774a] disabled:opacity-50 text-white font-bold text-xs rounded-xl transition shadow-xs cursor-pointer select-none"
            >
              Submit & Check Lyrics Alignment
            </button>
          ) : (
            <div className="p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in border text-xs font-bold leading-normal">
              {gameVerdict === 'success' ? (
                <div className="text-[#008855] flex items-center gap-2">
                  <span className="text-xl">🏆</span>
                  <div>
                    <p className="font-display">Perfect Lyrics Matched! (+35 XP Rewards)</p>
                    <p className="text-[10px] text-emerald-700 font-mono font-medium">Your natural speed cognitive retention is superb!</p>
                  </div>
                </div>
              ) : (
                <div className="text-rose-700 flex items-center gap-2">
                  <span className="text-xl">❌</span>
                  <div>
                    <p className="font-display">Incorrect Sequence Alignment</p>
                    <p className="text-[10px] text-rose-600 font-mono font-medium">Please play the audio clip once more to catch the order.</p>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setUserSelections([]);
                    setGameVerdict('unsubmitted');
                  }}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition text-xs font-bold cursor-pointer"
                >
                  Try Again
                </button>
                <button
                  onClick={handleNextLyrics}
                  className="px-4 py-2 bg-[#008855] hover:bg-[#00774a] text-white rounded-xl transition text-xs font-bold cursor-pointer"
                >
                  Go to Next Challenge
                </button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
