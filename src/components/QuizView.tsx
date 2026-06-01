import React, { useState } from 'react';
import { Lesson, QuizQuestion } from '../types';
import { Award, CheckCircle2, AlertCircle, HelpCircle, ArrowRight, RotateCcw, Volume2, Sparkles } from 'lucide-react';

interface QuizViewProps {
  lesson: Lesson;
  onCompleteQuiz: (score: number, total: number) => void;
}

export default function QuizView({ lesson, onCompleteQuiz }: QuizViewProps) {
  const quizList = lesson.quiz || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentQuestion: QuizQuestion | undefined = quizList[currentIdx];

  const handleSelectChoice = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedIdx(idx);
  };

  const speakAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[^a-zA-Z0-9\s]/g, '');
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCheck = () => {
    if (selectedIdx === null || hasSubmitted) return;
    
    setHasSubmitted(true);
    const isCorrect = selectedIdx === currentQuestion?.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < quizList.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setHasSubmitted(false);
    } else {
      setQuizDone(true);
      onCompleteQuiz(score, quizList.length);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setHasSubmitted(false);
    setScore(0);
    setQuizDone(false);
  };

  if (quizList.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-[#E6E4DF] text-center space-y-4 shadow-xs">
        <HelpCircle className="h-12 w-12 text-[#997B00] mx-auto opacity-70" />
        <h3 className="text-sm font-bold text-gray-800 font-display">ምንም የምዘና ጥያቄ አልተዘጋጀም (No Quiz Data)</h3>
        <p className="text-xs text-gray-500 font-ethiopic leading-relaxed max-w-sm mx-auto">
          ለዚህ ምዕራፍ ልዩ ፈተና ገና አልተዘጋጀም። እባኮትን ሌሎች ምዕራፎችን ወይም የቃላት አሰላለፍ ልምምዶችን ይጠቀሙ።
        </p>
      </div>
    );
  }

  if (quizDone) {
    const passed = score >= quizList.length / 2;
    return (
      <div className="bg-white rounded-3xl p-8 border border-[#E6E4DF] text-center space-y-5 shadow-xs animate-fade-in">
        <div className="h-16 w-16 bg-[#FFCD00]/10 rounded-3xl flex items-center justify-center text-4xl mx-auto shadow-xs border border-[#FFCD00]/30 animate-bounce">
          🏆
        </div>
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#997B00] font-bold uppercase">QUIZ SUMMARY</span>
          <h3 className="text-lg font-bold text-gray-800 mt-1 font-ethiopic">
            የፈተና ውጤት ማጠቃለያ (Quiz Completed!)
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Lesson: {lesson.englishTitle}</p>
        </div>

        <div className="bg-[#F9F8F6] p-5 rounded-2xl border border-[#E6E4DF] max-w-xs mx-auto">
          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold font-mono">YOUR SCORE</p>
          <p className="text-3xl font-black text-gray-900 mt-1">
            {score} <span className="text-sm font-normal text-gray-500">/ {quizList.length}</span>
          </p>
          <p className="text-xs font-bold font-ethiopic text-[#008855] mt-2 leading-relaxed">
            {passed ? '🎉 እንኳን ደስ አለዎት! ፈተናውን በትክክል አልፈዋል።' : '💪 አይዞዎት! አንዴ ደግመው ይለማመዱ።'}
          </p>
        </div>

        <div className="flex gap-3 justify-center max-w-sm mx-auto">
          <button
            onClick={handleReset}
            className="grow py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="font-ethiopic">እንደገና ሞክር</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs animate-fade-in">
      {/* Header */}
      <div className="p-5 border-b border-[#E6E4DF] bg-linear-to-r from-[#F0F7F4] to-[#F9F8F6] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 bg-[#008855]/10 rounded-xl flex items-center justify-center text-[#008855] border border-[#008855]/20 font-bold">
            Q
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Bilingual Quiz (የምዘና ፈተና)</h3>
            <p className="text-[10px] text-gray-400 font-mono">QUESTION {currentIdx + 1} OF {quizList.length}</p>
          </div>
        </div>
        <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
          Score: {score}/{quizList.length}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Question display */}
        <div className="space-y-2 select-none">
          <h4 className="text-base font-bold text-gray-900 leading-snug">
            {currentQuestion.question}
          </h4>
          {currentQuestion.questionTranslation && (
            <p className="text-xs text-slate-500 font-medium font-ethiopic leading-relaxed border-l-2 border-[#008855] pl-3.5 italic bg-[#F9F8F6]/40 p-2.5 rounded-r-xl">
              {currentQuestion.questionTranslation}
            </p>
          )}
        </div>

        {/* Choices container list */}
        <div className="space-y-3">
          {currentQuestion.choices.map((choice, index) => {
            const isSelected = selectedIdx === index;
            const isCorrectAnswer = currentIdx < quizList.length && index === currentQuestion.correctIndex;
            let choiceStyle = 'border-[#E6E4DF] hover:border-gray-400 bg-white';
            
            if (isSelected) {
              choiceStyle = 'border-[#008855] bg-[#F0F7F4]/40 ring-1 ring-[#008855]/20';
            }
            if (hasSubmitted) {
              if (isCorrectAnswer) {
                choiceStyle = 'border-green-600 bg-green-50 text-green-950 ring-1 ring-green-600/30';
              } else if (isSelected && !isCorrectAnswer) {
                choiceStyle = 'border-red-500 bg-red-50 text-red-950 ring-3 ring-red-500/10';
              } else {
                choiceStyle = 'opacity-60 border-[#E6E4DF] bg-white';
              }
            }

            return (
              <button
                key={index}
                disabled={hasSubmitted}
                onClick={() => handleSelectChoice(index)}
                className={`w-full p-4 text-left text-sm rounded-2xl border-2 transition duration-200 cursor-pointer flex items-center justify-between font-display ${choiceStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-lg text-[11px] font-bold font-mono flex items-center justify-center border ${
                    isSelected 
                      ? 'bg-[#008855] text-white border-transparent' 
                      : 'bg-gray-100 text-gray-500 border-gray-200'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="font-semibold">{choice}</span>
                </div>
                
                {hasSubmitted && isCorrectAnswer && (
                  <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                )}
                {hasSubmitted && isSelected && !isCorrectAnswer && (
                  <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback block */}
        {hasSubmitted && (
          <div className={`p-4 rounded-2xl border transition duration-200 ${
            selectedIdx === currentQuestion.correctIndex
              ? 'bg-[#F0F7F4] border-[#008855]/20 text-emerald-950'
              : 'bg-red-50 border-red-200 text-red-950'
          }`}>
            <div className="flex gap-2.5 items-start">
              <span className="text-xl">
                {selectedIdx === currentQuestion.correctIndex ? '🎯' : '💡'}
              </span>
              <div>
                <p className="text-xs font-bold block mb-1">
                  {selectedIdx === currentQuestion.correctIndex 
                    ? 'Excellent job! (ትክክለኛ መልስ)' 
                    : 'Oops, let\'s learn! (ትርጉም እና ማብራሪያ)'}
                </p>
                <p className="text-xs font-ethiopic leading-relaxed italic text-gray-700">
                  {currentQuestion.explanation}
                </p>
                
                {selectedIdx === currentQuestion.correctIndex && (
                  <button
                    onClick={() => speakAudio(currentQuestion.choices[currentQuestion.correctIndex])}
                    className="mt-3 text-[10px] font-bold bg-[#008855]/10 text-[#008855] border border-[#008855]/20 px-2 py-1 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-[#008855]/20 transition"
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>ድምፅ አጫውት (Pronounce)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3 pt-3 border-t border-[#E6E4DF]">
          {!hasSubmitted ? (
            <button
              onClick={handleCheck}
              disabled={selectedIdx === null}
              className="grow py-3 bg-[#008855] hover:bg-[#00774a] text-white rounded-2xl font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>መልሱን ፈትሽ (Verify Answer)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="grow py-3 bg-[#1A1A1A] hover:bg-black text-white rounded-2xl font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              <span>
                {currentIdx + 1 < quizList.length ? 'ቀጣይ ጥያቄ (Next Question)' : 'ፈተናውን ጨርስ (Finish Quiz)'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
