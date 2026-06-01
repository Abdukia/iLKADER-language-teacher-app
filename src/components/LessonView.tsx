import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { Volume2, ChevronRight, ChevronLeft, GraduationCap, ArrowRight, ShieldCheck, RefreshCw, Clock, Download, HardDrive } from 'lucide-react';
import { motion } from 'motion/react';

interface LessonViewProps {
  lesson: Lesson;
  onStartPractice: () => void;
}

export default function LessonView({ lesson, onStartPractice }: LessonViewProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Offline Simulation States
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Sync download status from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`ilkader_offline_lesson_${lesson.id}`);
    setIsDownloaded(saved === 'true');
    setDownloadProgress(saved === 'true' ? 100 : 0);
  }, [lesson.id]);

  const handleDownloadOffline = () => {
    if (isDownloading || isDownloaded) return;
    setIsDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          setIsDownloaded(true);
          localStorage.setItem(`ilkader_offline_lesson_${lesson.id}`, 'true');
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleRemoveOffline = () => {
    localStorage.removeItem(`ilkader_offline_lesson_${lesson.id}`);
    setIsDownloaded(false);
    setDownloadProgress(0);
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((currentCardIndex + 1) % lesson.flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((currentCardIndex - 1 + lesson.flashcards.length) % lesson.flashcards.length);
    }, 150);
  };

  const currentCard = lesson.flashcards[currentCardIndex];

  return (
    <div className="space-y-6">
      
      {/* Upper info panel details for bite-size time indicators and download offline selectors */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <div className="space-y-1.5 grow">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-black text-[#008855] bg-[#F0F7F4] border border-[#008855]/20 px-2.5 py-0.5 rounded-full">
              Category: {lesson.category.toUpperCase()}
            </span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-gray-500">
              <Clock className="h-3.5 w-3.5 text-gray-400" />
              <span>⏱️ 12-Min Byte Lesson (አጭር ሞጁል)</span>
            </div>
          </div>
          <h4 className="text-sm font-black text-gray-800 font-display">
            {lesson.englishTitle} — <span className="font-ethiopic font-bold text-gray-750">{lesson.geezTitle}</span>
          </h4>
          <p className="text-xs text-gray-400 font-ethiopic leading-normal leading-relaxed">{lesson.descriptionAmharic}</p>
        </div>

        {/* Dynamic Download Area button */}
        <div className="shrink-0 space-y-1 w-full md:w-auto">
          {isDownloaded ? (
            <div className="space-y-1.5 text-left md:text-right">
              <div className="flex items-center gap-1 text-xs text-[#008855] font-bold">
                <ShieldCheck className="h-4 w-4" />
                <span>Downloaded for Offline (እንተርኔት አልባ ዝግጁ)</span>
              </div>
              <div className="flex gap-2 items-center text-[10px] font-mono text-gray-400">
                <HardDrive className="h-3 w-3" />
                <span>Cached: ~124 KB • Ready</span>
                <button 
                  onClick={handleRemoveOffline}
                  className="text-red-500 hover:underline font-bold font-sans ml-1 text-[9.5px]"
                >
                  Remove cache
                </button>
              </div>
            </div>
          ) : isDownloading ? (
            <div className="w-full md:w-36 space-y-1 text-center">
              <div className="flex justify-between text-[10px] font-mono text-gray-400 font-semibold mb-1">
                <span>Downloading...</span>
                <span>{downloadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#008855] rounded-full transition-all duration-150"
                  style={{ width: `${downloadProgress}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <button
              onClick={handleDownloadOffline}
              className="w-full md:auto px-4 py-2 bg-[#FAF9F6] border border-gray-250 hover:bg-gray-100/50 text-[#008855] hover:border-[#008855]/30 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition select-none"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Offline Download (ያለ ዕንተርኔት ለማጥናት)</span>
            </button>
          )}
        </div>
      </div>

      {/* Grammar Breakdown & SOV/SVO tables */}
      <div className="bg-white rounded-3xl shadow-sm border border-[#E6E4DF] overflow-hidden">
        <div className="p-5 border-b border-[#E6E4DF] bg-[#F9F8F6]/80 text-left">
          <span className="text-[10px] font-mono tracking-wider text-amber-600 font-bold uppercase block mb-1">UNIT GRAMMAR HUB</span>
          <h3 className="text-sm font-bold text-gray-800 font-display flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#008855]" />
            <span>{lesson.grammarSect.ruleName}</span>
          </h3>
        </div>

        <div className="p-6 text-left">
          <p className="text-xs font-semibold font-ethiopic text-gray-700 leading-relaxed bg-[#F9F8F6]/40 p-4 rounded-2xl border border-[#E6E4DF] mb-6">
            {lesson.grammarSect.amharicExplanation}
          </p>

          <h4 className="text-[10px] font-mono tracking-wider font-bold text-gray-400 uppercase mb-3">
            የአወቃቀር እማሬዎች (SOV vs SVO COMPARISON)
          </h4>

          {/* Table container */}
          <div className="space-y-4">
            {lesson.grammarSect.sovVsSvoEx.map((ex, idx) => (
              <div 
                key={idx} 
                className="p-4 rounded-2xl border border-[#E6E4DF] bg-white grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#F9F8F6]/30 transition text-left"
              >
                {/* Source Amharic */}
                <div className="md:col-span-3">
                  <span className="text-[9px] font-mono text-gray-400 block uppercase mb-0.5">AMHARIC (SOV)</span>
                  <p className="font-bold text-gray-900 text-sm font-ethiopic">{ex.amharic}</p>
                  <p className="text-[10px] text-gray-405 italic font-mono mt-0.5">{ex.amharicTranslit}</p>
                </div>

                {/* Incorrect Direct Word-for-Word Translation */}
                <div className="md:col-span-3 pb-2 md:pb-0">
                  <span className="text-[9px] font-mono text-rose-500 block uppercase mb-0.5">LITERAL ERROR (SOV English)</span>
                  <p className="font-bold text-rose-600 text-sm font-display line-through rounded-xl bg-rose-50 border border-rose-100 px-2.5 py-1 inline-block">
                    {ex.incorrectEnglish}
                  </p>
                </div>

                {/* Correct English SVO with Audio */}
                <div className="md:col-span-4 flex items-center gap-2.5">
                  <div className="grow">
                    <span className="text-[9px] font-mono text-[#008855] block uppercase mb-0.5">CORRECT ENGLISH (SVO)</span>
                    <p className="font-bold text-[#008855] text-sm font-display bg-[#F0F7F4] border border-[#008855]/10 px-2.5 py-1 rounded-xl inline-block">
                      {ex.correctEnglish}
                    </p>
                  </div>
                  <button
                    onClick={() => speak(ex.correctEnglish)}
                    className="p-2 bg-[#F0F7F4] hover:bg-[#e4f2eb] text-[#008855] border border-[#008855]/10 rounded-xl transition shrink-0 cursor-pointer"
                    title="ድምፅ አጫውት"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Pedagogy explanation */}
                <div className="md:col-span-2 pt-2 md:pt-0 border-t md:border-t-0 border-[#E6E4DF]">
                  <p className="text-[11px] text-gray-650 font-ethiopic leading-relaxed">
                    {ex.ruleNotes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Bilingual Flashcards section */}
      {lesson.flashcards && lesson.flashcards.length > 0 && (
        <div className="bg-white rounded-3xl shadow-sm border border-[#E6E4DF] p-6 text-left">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-amber-600 font-bold uppercase block">VOCABULARY DRILL</span>
              <h4 className="text-sm font-bold text-gray-800 font-ethiopic">ቃላት ማወዳደሪያ ካርዶች (Interactive Flashcards)</h4>
            </div>
            <span className="text-xs font-mono text-gray-400 font-semibold">
              {currentCardIndex + 1} / {lesson.flashcards.length}
            </span>
          </div>

          {/* The Flashcard wrapper */}
          <div className="flex flex-col items-center">
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              className="w-full max-w-sm h-48 cursor-pointer relative perspective"
            >
              <div className={`w-full h-full duration-300 transform-style preserve-3d transition-all ${
                isFlipped ? 'rotate-y-180' : ''
              }`}>
                {/* Front: Amharic */}
                <div className="absolute inset-0 backface-hidden bg-linear-to-br from-amber-50 to-orange-50/50 border border-amber-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                  <span className="text-[10px] font-mono text-amber-700 tracking-wider font-bold">AMHARIC (አማርኛ)</span>
                  <div className="text-center">
                    <h2 className="text-xl font-bold font-ethiopic text-amber-950">{currentCard.front}</h2>
                  </div>
                  <p className="text-[10px] text-center text-amber-800/80 font-ethiopic">ካርዱን ለመገልበጥ እዚህ ይጫኑ</p>
                </div>

                {/* Back: English */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-linear-to-br from-emerald-50 to-teal-50/50 border border-emerald-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-emerald-700 tracking-wider font-bold">ENGLISH (እንግሊዝኛ)</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // prevent flipping the card back
                        speak(currentCard.back);
                      }}
                      className="p-1.5 px-3 bg-[#F0F7F4] hover:bg-[#e4f2eb] text-[#008855] border border-[#008855]/10 rounded-xl text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>አጫውት</span>
                    </button>
                  </div>
                  <div className="text-center">
                    <h2 className="text-xl font-bold font-display text-emerald-950 tracking-tight">{currentCard.back}</h2>
                    <p className="text-xs text-gray-600 font-ethiopic mt-2">{currentCard.explanation}</p>
                  </div>
                  <p className="text-[10px] text-center text-emerald-800/80 font-ethiopic">ወደ አማርኛ ለመመለስ እዚህ ይጫኑ</p>
                </div>
              </div>
            </div>

            {/* Flip controller controls */}
            <div className="flex items-center gap-4 mt-5">
              <button
                onClick={prevCard}
                className="p-2 border border-[#E6E4DF] bg-white hover:bg-[#F9F8F6] text-gray-600 rounded-xl transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              
              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="px-4 py-1.5 border border-amber-200 text-amber-800 bg-amber-50/50 hover:bg-amber-50 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span className="font-ethiopic">ካርዱን ግልብጥ</span>
              </button>

              <button
                onClick={nextCard}
                className="p-2 border border-[#E6E4DF] bg-white hover:bg-[#F9F8F6] text-gray-600 rounded-xl transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unit transition CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={onStartPractice}
          className="grow py-3.5 bg-[#008855] hover:bg-[#00774a] text-white rounded-2xl font-bold flex items-center justify-center gap-2 cursor-pointer transition text-xs font-display select-none shadow-xs"
        >
          <span className="font-ethiopic">የቃላት አሰላለፍ ጨዋታዎችን ጀምር (Start Practice)</span>
          <ArrowRight className="h-4 w-4 animate-pulse" />
        </button>
      </div>
    </div>
  );
}
