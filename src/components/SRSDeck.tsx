import React, { useState, useEffect } from 'react';
import { 
  Inbox, 
  Calendar, 
  RefreshCw, 
  ThumbsUp, 
  Check, 
  Layers, 
  Sparkles, 
  Zap, 
  CheckCircle,
  HelpCircle,
  Clock
} from 'lucide-react';

interface SRSCard {
  id: string;
  front: string; // Amharic word/phrase
  back: string;  // English target phrase
  lessonTitle: string;
  stage: number;  // SRS interval state (0 to 4)
  intervalDays: number;
  nextReviewDate: number; // millisecond timestamp
  attempts: number;
}

const DEFAULT_SRS_DECK: SRSCard[] = [
  { id: 'srs-1', front: "መልካም ቀን!", back: "Have a nice day!", lessonTitle: "Greetings", stage: 0, intervalDays: 1, nextReviewDate: Date.now(), attempts: 0 },
  { id: 'srs-2', front: "እባክህ ቡና አምጣልኝ።", back: "Please bring me coffee.", lessonTitle: "Daily Dialogues", stage: 0, intervalDays: 1, nextReviewDate: Date.now(), attempts: 0 },
  { id: 'srs-3', front: "የእንግሊዝኛ ትምህርት እወዳለሁ።", back: "I like English lessons.", lessonTitle: "Basics Part 1", stage: 1, intervalDays: 2, nextReviewDate: Date.now() - 5000, attempts: 1 },
  { id: 'srs-4', front: "የት ነው የምትሄደው?", back: "Where are you going?", lessonTitle: "Travel & Taxi", stage: 2, intervalDays: 4, nextReviewDate: Date.now() + 86400000, attempts: 2 },
  { id: 'srs-5', front: "ይቅርታ፣ አልገባኝም።", back: "Sorry, I do not understand.", lessonTitle: "Common Phrases", stage: 3, intervalDays: 7, nextReviewDate: Date.now(), attempts: 1 },
  { id: 'srs-6', front: "ቁርስ በልተሃል?", back: "Have you eaten breakfast?", lessonTitle: "Everyday Chit Chat", stage: 0, intervalDays: 1, nextReviewDate: Date.now(), attempts: 0 }
];

export default function SRSDeck() {
  const [deck, setDeck] = useState<SRSCard[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  // Load and initialize SRS deck state
  useEffect(() => {
    const saved = localStorage.getItem('ilkader_srs_deck_v1');
    if (saved) {
      try {
        setDeck(JSON.parse(saved));
      } catch (e) {
        setDeck(DEFAULT_SRS_DECK);
      }
    } else {
      setDeck(DEFAULT_SRS_DECK);
      localStorage.setItem('ilkader_srs_deck_v1', JSON.stringify(DEFAULT_SRS_DECK));
    }
  }, []);

  const saveDeckToLocalStorage = (updatedDeck: SRSCard[]) => {
    setDeck(updatedDeck);
    localStorage.setItem('ilkader_srs_deck_v1', JSON.stringify(updatedDeck));
  };

  // Filter cards scheduled, or past due date
  const dueCards = deck.filter(card => card.nextReviewDate <= Date.now());
  const futureCards = deck.filter(card => card.nextReviewDate > Date.now());

  useEffect(() => {
    if (dueCards.length > 0 && activeCardIndex === null) {
      setActiveCardIndex(0);
    } else if (dueCards.length === 0) {
      setActiveCardIndex(null);
    }
  }, [deck, activeCardIndex, dueCards.length]);

  const activeCard = activeCardIndex !== null && dueCards[activeCardIndex] ? dueCards[activeCardIndex] : null;

  // Process rating response using SM-2-like spaced scheduling
  const handleRateCard = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;

    let intervalChange = 1;
    let newStage = activeCard.stage;

    switch (rating) {
      case 'again':
        intervalChange = 0.1; // short fallback review (e.g. within minutes)
        newStage = 0;
        break;
      case 'hard':
        intervalChange = 1; // 1-day interval
        newStage = Math.max(0, activeCard.stage - 1);
        break;
      case 'good':
        intervalChange = activeCard.stage === 0 ? 3 : activeCard.stage === 1 ? 5 : activeCard.stage * 4;
        newStage = Math.min(4, activeCard.stage + 1);
        break;
      case 'easy':
        intervalChange = activeCard.stage === 0 ? 6 : activeCard.stage === 1 ? 10 : activeCard.stage * 8;
        newStage = Math.min(4, activeCard.stage + 2);
        break;
    }

    // Add immediate XP points reward
    setXpEarned(prev => prev + 10);
    const savedXp = localStorage.getItem('ilkader_scores_xp');
    const curXp = savedXp ? parseInt(savedXp, 10) : 100;
    localStorage.setItem('ilkader_scores_xp', String(curXp + 15));

    const hours = intervalChange * 24;
    const nextTimestamp = Date.now() + (hours * 60 * 60 * 1000);

    const updatedDeck = deck.map(item => {
      if (item.id === activeCard.id) {
        return {
          ...item,
          stage: newStage,
          intervalDays: parseFloat(intervalChange.toFixed(1)),
          nextReviewDate: nextTimestamp,
          attempts: item.attempts + 1
        };
      }
      return item;
    });

    saveDeckToLocalStorage(updatedDeck);
    
    // Rotate cards, or reset flip
    setIsFlipped(false);
    setTimeout(() => {
      if (dueCards.length > 1) {
        // Keep within bounds
        setActiveCardIndex(0);
      } else {
        setActiveCardIndex(null);
      }
    }, 200);
  };

  const handleResetSRSDeck = () => {
    const resetted = DEFAULT_SRS_DECK.map(c => ({
      ...c,
      nextReviewDate: Date.now(), // Scheduled for now
      stage: 0,
      attempts: 0
    }));
    saveDeckToLocalStorage(resetted);
    setActiveCardIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Top Banner introducing SRS concept */}
      <div className="bg-gradient-to-br from-[#1A1A1A] via-teal-900 to-indigo-950 rounded-3xl p-6 text-white border border-[#E6E4DF]/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
          <div className="bg-ethio-green h-1/3 w-full"></div>
          <div className="bg-ethio-gold h-1/3 w-full"></div>
          <div className="bg-ethio-red h-1/3 w-full"></div>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono tracking-widest text-[#FFCD00] font-bold uppercase">
              SuperMemo-2 Smart Retention Engine
            </span>
            <h3 className="text-base font-bold font-display tracking-tight text-white font-ethiopic">
              የላቀ የማስታወሻ ደብተር - Spaced Repetition (SRS)
            </h3>
            <p className="text-xs text-white/80 font-ethiopic leading-relaxed max-w-xl">
              ቃላቱን ከመዘንጋትዎ ጥቂት ደቂቃዎች ቀደም ብሎ በትክክለኛው ጊዜ ደጋግመው በመለማመድ በአጭር ጊዜ ውስጥ በቋሚነት እንዲያስታውሱ የሚያስችል ዘመናዊ የጥናት ዘዴ።
            </p>
          </div>
          <div className="py-2 px-3 bg-white/10 rounded-2xl border border-white/20 text-center font-mono shrink-0">
            <span className="text-[10px] text-[#FFCD00] font-bold block uppercase tracking-wide">PENDING DUE</span>
            <span className="text-xl font-black text-white">{dueCards.length} Words</span>
          </div>
        </div>
      </div>

      {/* Main card stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Memory Stats Deck Overview */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-[#E6E4DF] p-5 space-y-4">
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider block">SRS Deck Statistics</span>
          
          <div className="space-y-2.5">
            {/* Due now */}
            <div className="flex items-center justify-between p-3.5 bg-rose-50 border border-rose-100 rounded-2xl">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-rose-600" />
                <span className="text-xs font-bold text-rose-900 font-ethiopic">ያረጁ ቃላት (Due Now)</span>
              </div>
              <span className="font-mono text-sm font-black text-rose-700">{dueCards.length}</span>
            </div>

            {/* Locked for future */}
            <div className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-900 font-ethiopic">የተዘገዩ ቃላት (Scheduled)</span>
              </div>
              <span className="font-mono text-sm font-black text-emerald-700">{futureCards.length}</span>
            </div>
          </div>

          <div className="p-4 bg-gray-50/50 rounded-2xl border border-[#E6E4DF] text-xs leading-relaxed text-gray-500 space-y-2">
            <p className="font-bold text-gray-800 font-display">Interval Stage Guide:</p>
            <ul className="space-y-1.5 list-disc list-inside text-[11px]">
              <li><strong className="text-rose-700">Stage 0</strong>: New or recently forgotten words (1d)</li>
              <li><strong className="text-amber-700">Stage 1-2</strong>: Developing retention (3d - 5d)</li>
              <li><strong className="text-[#008855]">Stage 3-4</strong>: Solid permanent memories (7d+)</li>
            </ul>
          </div>

          {dueCards.length === 0 && (
            <button
              onClick={handleResetSRSDeck}
              className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold text-center transition cursor-pointer select-none"
            >
              Reset Retention intervals & Practice Again
            </button>
          )}
        </div>

        {/* Active SRS Practice area */}
        <div className="lg:col-span-2 space-y-6">
          
          {activeCard ? (
            <div className="space-y-4">
              
              {/* Card Container with custom flip action styling */}
              <div 
                onClick={() => setIsFlipped(!isFlipped)}
                className={`h-64 rounded-3xl cursor-pointer perspective-1000 relative select-none transition-all duration-300 border ${
                  isFlipped 
                    ? 'bg-linear-to-b from-[#FAF9F6] to-white border-[#008855]' 
                    : 'bg-white hover:bg-gray-50/60 border-[#E6E4DF]'
                } p-6 flex flex-col justify-between shadow-xs`}
              >
                
                {/* Upper row details */}
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] text-[#008855] font-bold bg-[#F0F7F4] border border-[#008855]/20 px-2.5 py-0.5 rounded-full">
                    {activeCard.lessonTitle} Chapter
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Stage: {activeCard.stage}/4</span>
                  </span>
                </div>

                {/* Core text content */}
                <div className="text-center space-y-4 py-8">
                  {!isFlipped ? (
                    <div className="space-y-2">
                      <p className="text-2xl font-black text-[#008855] tracking-tight font-ethiopic leading-snug">
                        {activeCard.front}
                      </p>
                      <span className="text-[10.5px] text-gray-400 font-bold font-ethiopic block uppercase tracking-wider animate-pulse">
                        ከስተጀርባ ያለውን ለመጫን ይጫኑ (TAP TO FLIP)
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-2 animate-fade-in">
                      <span className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">TARGET ENGLISH SVO STYLE:</span>
                      <p className="text-xl font-bold text-gray-900 tracking-tight font-display">
                        {activeCard.back}
                      </p>
                    </div>
                  )}
                </div>

                {/* Subtitle details */}
                <div className="text-center text-[10px] text-gray-405 font-mono">
                  {isFlipped ? '📖 Click anywhere to flip back' : '🧠 Recall the correct English order first!'}
                </div>

              </div>

              {/* Memory confidence feedback triggers (SM-2 buttons) */}
              {isFlipped && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in">
                  
                  {/* Rating: Again */}
                  <button
                    onClick={() => handleRateCard('again')}
                    className="p-3 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-950 font-bold rounded-2xl text-xs flex flex-col items-center gap-1 select-none transition cursor-pointer"
                  >
                    <span className="font-ethiopic">ድገም (Again)</span>
                    <span className="text-[8.5px] text-rose-600 font-mono lowercase">Review immediately</span>
                  </button>

                  {/* Rating: Hard */}
                  <button
                    onClick={() => handleRateCard('hard')}
                    className="p-3 bg-amber-50/50 border border-amber-200/50 hover:bg-amber-100 text-amber-950 font-bold rounded-2xl text-xs flex flex-col items-center gap-1 select-none transition cursor-pointer"
                  >
                    <span className="font-ethiopic font-semibold">ከባድ (Hard)</span>
                    <span className="text-[8.5px] text-amber-700 font-mono lowercase">Review tomorrow</span>
                  </button>

                  {/* Rating: Good */}
                  <button
                    onClick={() => handleRateCard('good')}
                    className="p-3 bg-[#FAF9F6] border border-[#E6E4DF] hover:bg-gray-150 text-[#008855] font-bold rounded-2xl text-xs flex flex-col items-center gap-1 select-none transition cursor-pointer"
                  >
                    <span className="font-ethiopic">ጥሩ (Good)</span>
                    <span className="text-[8.5px] text-emerald-600 font-mono lowercase">Interval 3-5 days</span>
                  </button>

                  {/* Rating: Easy */}
                  <button
                    onClick={() => handleRateCard('easy')}
                    className="p-3 bg-[#F0F7F4] border border-[#008855]/25 hover:bg-[#e4cb00]/10 text-[#008855] font-bold rounded-2xl text-xs flex flex-col items-center gap-1 select-none transition cursor-pointer"
                  >
                    <span className="font-ethiopic">ቀላል (Easy)</span>
                    <span className="text-[8.5px] text-emerald-800 font-mono lowercase">Interval 6-10 days</span>
                  </button>

                </div>
              )}

            </div>
          ) : (
            <div className="p-10 text-center bg-white border border-[#E6E4DF] rounded-3xl space-y-4">
              <div className="h-16 w-16 bg-[#F0F7F4] border border-[#008855]/20 text-[#008855] rounded-3xl flex items-center justify-center text-2xl mx-auto shadow-xs">
                🎉
              </div>
              <h4 className="text-sm font-bold text-gray-800 uppercase font-display">ማጠቃለያ፦ የዛሬው ደርሷል! (Deck Clean!)</h4>
              <p className="text-xs text-gray-500 font-ethiopic leading-relaxed max-w-sm mx-auto">
                እንኳን ደስ አለዎት! ያረጁ የቃል ትዝታዎች ሁሉ በስኬት ታድሰዋል። አዳዲስ ቃላት ቀጣዩ ክፍል ሲደርሱ በራስ ሰር ይታደሳሉ፤ ወይም ከታች ያለውን ቁልፍ ተጠቅመው መዘግየቱን እንደገና በማስጀመር ጥናቱን መቀጠል ይችላሉ።
              </p>
              
              <button
                onClick={handleResetSRSDeck}
                className="inline-flex items-center gap-1 px-5 py-2.5 bg-[#008855] hover:bg-[#00774a] text-white text-xs font-bold rounded-2xl transition shadow-xs cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>ቃላቱን እንደገና ጥና (Keep Refreshing)</span>
              </button>
            </div>
          )}

          {/* List of Deck items showing status indicators */}
          <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs">
            <div className="p-4 border-b border-[#E6E4DF] bg-gray-50/50 flex justify-between items-center">
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">Indexed Active Vocabs Deck</span>
              <span className="text-[9.5px] font-mono text-[#008855] font-bold">{deck.length} Total</span>
            </div>
            <div className="divide-y divide-[#E6E4DF]">
              {deck.map((wordCard, idx) => {
                const isDue = wordCard.nextReviewDate <= Date.now();
                return (
                  <div key={wordCard.id || idx} className="p-4 flex items-center justify-between text-xs hover:bg-[#FAF9F6]/20 transition">
                    <div className="space-y-0.5">
                      <p className="font-bold text-gray-800 font-ethiopic">{wordCard.front}</p>
                      <p className="text-[10px] text-gray-405 font-mono font-medium">{wordCard.back}</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        isDue 
                          ? 'bg-rose-50 text-rose-700 border border-rose-100' 
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}>
                        {isDue ? '⚠️ Due Now' : '📅 Scheduled'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
