import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { Check, RotateCcw, Volume2, HelpCircle, GraduationCap, ChevronRight, Sparkles } from 'lucide-react';

interface GrammarPracticeProps {
  lesson: Lesson;
  onComplete: () => void;
}

export default function GrammarPractice({ lesson, onComplete }: GrammarPracticeProps) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [streak, setStreak] = useState(0);

  const currentExercise = lesson.wordArrangers[exerciseIndex];

  // Initialize randomized lists
  useEffect(() => {
    if (currentExercise) {
      setAvailableWords([...currentExercise.scrambledWords]);
      setSelectedWords([]);
      setIsChecked(false);
      setIsCorrect(false);
      setShowExplanation(false);
    }
  }, [exerciseIndex, currentExercise]);

  const selectWord = (word: string) => {
    if (isChecked) return;
    setSelectedWords([...selectedWords, word]);
    setAvailableWords(availableWords.filter(w => w !== word));
  };

  const deselectWord = (word: string) => {
    if (isChecked) return;
    setAvailableWords([...availableWords, word]);
    setSelectedWords(selectedWords.filter(w => w !== word));
  };

  const handleReset = () => {
    if (!currentExercise) return;
    setSelectedWords([]);
    setAvailableWords([...currentExercise.scrambledWords]);
    setIsChecked(false);
    setIsCorrect(false);
    setShowExplanation(false);
  };

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const checkAnswer = () => {
    if (!currentExercise) return;
    const answer = selectedWords.join(' ');
    // Handle punctuation/spacing case insensitivity
    const cleanAnswer = answer.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
    const cleanCorrect = currentExercise.correctSentence.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");

    const correct = cleanAnswer === cleanCorrect;
    setIsCorrect(correct);
    setIsChecked(true);
    setShowExplanation(true);

    if (correct) {
      setStreak(prev => prev + 1);
      playTTS(currentExercise.correctSentence);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (exerciseIndex < lesson.wordArrangers.length - 1) {
      setExerciseIndex(exerciseIndex + 1);
    } else {
      onComplete();
    }
  };

  if (!currentExercise) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl shadow-sm border border-[#E6E4DF]">
        <GraduationCap className="h-12 w-12 text-[#997B00] mx-auto mb-3" />
        <p className="text-gray-700 font-semibold font-ethiopic">ለዚህ ምዕራፍ የተለየ የአሰላለፍ ልምምድ አልተዘጋጀም።</p>
        <button 
          onClick={onComplete}
          className="mt-4 px-6 py-2 bg-ethio-green text-white rounded-xl shadow-xs hover:bg-opacity-95 font-ethiopic"
        >
          ወደ መነሻ ተመለስ
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[#E6E4DF] overflow-hidden">
      {/* Exercise header */}
      <div className="p-5 border-b border-[#E6E4DF] bg-linear-to-r from-emerald-50/40 via-amber-50/20 to-rose-50/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#F0F7F4] text-[#008855] rounded-xl">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-800 font-display">የሰዋስው ቃላት አሰላለፍ ልምምድ (SVO Alignment)</h3>
            <p className="text-[11px] text-gray-500 font-ethiopic font-medium">የአማርኛውን ሀሳብ በእንግሊዝኛ የቃላት ቅደም ተከተል ያስተካክሉ</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs text-gray-500 font-ethiopic">ደረጃ</span>
            <p className="text-xs font-semibold text-gray-700 font-mono">
              {exerciseIndex + 1} / {lesson.wordArrangers.length}
            </p>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-[#FFCD00]/10 text-[#997B00] border border-[#FFCD00]/30 px-2.5 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-[#FFCD00] fill-[#FFCD00] animate-pulse" />
              <span>{streak} Streak!</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Contrast Guide Card */}
        <div className="mb-6 p-4 bg-[#FFCD00]/10 rounded-2xl border border-[#FFCD00]/30 text-amber-900">
          <div className="flex gap-2 items-start">
            <HelpCircle className="h-5 w-5 text-[#997B00] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold font-display mb-1 flex items-center gap-1 text-[#997B00]">
                <span>ትውስታ:</span>
                <span className="bg-[#FFCD00]/20 text-[#997B00] text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">SOV vs SVO</span>
              </p>
              <p className="text-xs text-amber-900/90 font-ethiopic leading-relaxed">
                በአማርኛ መጨረሻ ላይ የሚቀመጠውን <strong className="text-rose-700 font-semibold">ግሥ (Verb)</strong>፤ በእንግሊዝኛ ግን <strong className="text-[#008855] font-semibold">ከተሳቢው (Object) በፊት</strong> ማድረግዎን አይርሱ።
              </p>
            </div>
          </div>
        </div>

        {/* Translation Prompt Display */}
        <div className="text-center py-6 px-4 bg-gray-50/50 rounded-2xl border border-[#E6E4DF] mb-6">
          <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold block mb-2">AMHARIC SOURCE</span>
          <h2 className="text-lg font-bold text-[#1A1A1A] font-ethiopic leading-snug">
            "{currentExercise.promptAmharic}"
          </h2>
        </div>

        {/* Target building zones */}
        <div className="mb-8">
          <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold block mb-2">YOUR ENGLISH SENTENCE (SVO)</span>
          <div className="min-h-[70px] w-full p-3 bg-white border-2 border-dashed border-[#E6E4DF] rounded-2xl flex flex-wrap gap-2.5 items-center justify-center transition-all">
            {selectedWords.length === 0 ? (
              <p className="text-xs text-gray-400 font-ethiopic italic">ቃላቶቹን በቅደም ተከተል ለመደርደር ከታች ይመቱ</p>
            ) : (
              selectedWords.map((word, i) => (
                <button
                  key={`sel-${word}-${i}`}
                  onClick={() => deselectWord(word)}
                  disabled={isChecked}
                  className="px-4 py-2 bg-[#1A1A1A] text-white rounded-xl shadow-xs transition hover:scale-105 active:scale-95 text-sm font-semibold font-display flex items-center gap-1.5 cursor-pointer disabled:opacity-90 disabled:cursor-not-allowed"
                >
                  {word}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Available words selection */}
        <div className="mb-8">
          <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold block mb-2.5">CLICK WORDS TO REORDER</span>
          <div className="flex flex-wrap gap-2.5 justify-center min-h-[50px]">
            {availableWords.map((word, i) => (
              <button
                key={`avail-${word}-${i}`}
                onClick={() => selectWord(word)}
                disabled={isChecked}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1A1A1A] rounded-xl transition hover:shadow-xs active:scale-95 text-sm font-semibold font-display cursor-pointer"
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        {/* Checking results */}
        {isChecked && (
          <div className={`p-4 rounded-2xl mb-6 border transition-all ${
            isCorrect 
              ? 'bg-[#F0F7F4] border-[#008855]/20 text-[#008855]' 
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}>
            <div className="flex gap-3 items-start">
              <div className={`p-2 rounded-full shrink-0 ${isCorrect ? 'bg-[#008855]/10 text-[#008855]' : 'bg-rose-100 text-rose-850'}`}>
                {isCorrect ? <Check className="h-5 w-5" /> : <RotateCcw className="h-5 w-5" />}
              </div>
              <div className="grow">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm">
                    {isCorrect ? 'ትክክል ነው! (Perfect!)' : 'እንደገና ይሞክሩ! (Keep trying!)'}
                  </h4>
                  {isCorrect && (
                    <button 
                      onClick={() => playTTS(currentExercise.correctSentence)}
                      className="p-1 px-2.5 bg-[#008855]/10 hover:bg-[#008855]/20 text-[#008855] rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>ድምፅ አጫውት</span>
                    </button>
                  )}
                </div>
                
                <p className="text-xs mt-1.5 font-ethiopic leading-relaxed font-medium">
                  {currentExercise.explanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E6E4DF]">
          <button
            onClick={handleReset}
            disabled={selectedWords.length === 0}
            className="px-4 py-2.5 border border-[#E6E4DF] text-gray-600 rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer select-none active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="font-ethiopic">እንደገና ጀምር</span>
          </button>

          {!isChecked ? (
            <button
              onClick={checkAnswer}
              disabled={selectedWords.length === 0}
              className="grow py-2.5 bg-ethio-green hover:bg-opacity-95 text-white rounded-xl shadow-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition select-none disabled:opacity-50 disabled:cursor-not-allowed text-xs font-display"
            >
              <Check className="h-4 w-4" />
              <span className="font-ethiopic">መልስ አረጋግጥ (Check Answer)</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="grow py-2.5 bg-[#1A1A1A] hover:bg-black text-white rounded-xl shadow-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition select-none text-xs font-display"
            >
              <span className="font-ethiopic">
                {exerciseIndex < lesson.wordArrangers.length - 1 
                  ? 'ቀጣይ ፈተና (Next Challenge)' 
                  : 'የሰዋስው ትምህርቱን አጠናቅቅ'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
