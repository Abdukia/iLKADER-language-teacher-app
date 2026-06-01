import React from 'react';
import { Lesson } from '../types';
import { LESSONS } from '../data/lessons';
import { 
  BookOpen, 
  GraduationCap, 
  MessageSquare, 
  Award, 
  CheckCircle2, 
  Flame, 
  ArrowRight,
  Sparkles,
  Trophy,
  Mic,
  Layers,
  PlayCircle,
  FileText,
  User,
  Smartphone
} from 'lucide-react';

interface HomeHubProps {
  selectedLesson: Lesson;
  onSelectLesson: (lesson: Lesson) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  completedLessons: string[];
}

export default function HomeHub({ 
  selectedLesson, 
  onSelectLesson, 
  activeTab, 
  onSelectTab,
  completedLessons 
}: HomeHubProps) {

  // Grouped active learning streams with translations and styling metadata
  const CORE_PATHWAY = [
    {
      id: 'study',
      geezTitle: 'የዕለቱ ትምህርት',
      englishTitle: 'Lesson View',
      description: 'Review the bite-sized module with audio rules & flashcards.',
      icon: BookOpen,
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100/30'
    },
    {
      id: 'game',
      geezTitle: 'የሰዋስው ልምምድ',
      englishTitle: 'Grammar Arrange',
      description: 'Arrange words to master correct English-Amharic (SVO) order.',
      icon: GraduationCap,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50 border-amber-100 hover:bg-amber-105/30'
    },
    {
      id: 'spelling',
      geezTitle: 'የፊደል አጻጻፍ',
      englishTitle: 'Spelling Words',
      description: 'Interactive keyboard dictation to practice spelling key vocabulary.',
      icon: Sparkles,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50 border-indigo-100 hover:bg-indigo-100/30'
    },
    {
      id: 'quiz',
      geezTitle: 'የምዘና ጥያቄዎች',
      englishTitle: 'Unit Quiz',
      description: 'Pass the multiple-choice mock exam to unlock milestones and XP.',
      icon: Trophy,
      iconColor: 'text-rose-600',
      bgColor: 'bg-rose-50 border-rose-100 hover:bg-rose-100/30'
    }
  ];

  const PRACTICE_LABS = [
    {
      id: 'pronounce',
      geezTitle: 'የአጠራር አሰልጣኝ',
      englishTitle: 'Accent Coach',
      description: 'Read sentences aloud and get real-time accent scoring tips.',
      icon: Mic,
      iconColor: 'text-cyan-600',
      bgColor: 'bg-cyan-50 border-cyan-100 hover:bg-cyan-100/30'
    },
    {
      id: 'srs',
      geezTitle: 'የማስታወሻ ደብተር',
      englishTitle: 'SRS Deck',
      description: 'Spaced repetition flashcard deck for high memory retention.',
      icon: Layers,
      iconColor: 'text-violet-600',
      bgColor: 'bg-violet-50 border-violet-100 hover:bg-violet-105/30'
    },
    {
      id: 'comprehension',
      geezTitle: 'የግንዛቤ ማጎልበቻ',
      englishTitle: 'Comprehension',
      description: 'Listen to phrases and choose correct multiple translations.',
      icon: PlayCircle,
      iconColor: 'text-fuchsia-600',
      bgColor: 'bg-fuchsia-50 border-fuchsia-100 hover:bg-fuchsia-100/30'
    },
    {
      id: 'chat',
      geezTitle: 'የውይይት AI',
      englishTitle: 'Speak Speak Agent',
      description: 'Simulate friendly real-world scenarios with our smart tutor.',
      icon: MessageSquare,
      iconColor: 'text-sky-600',
      bgColor: 'bg-sky-50 border-sky-100 hover:bg-sky-100/30'
    }
  ];

  const PERSONAL_REGISTRY = [
    {
      id: 'cheatsheet',
      geezTitle: 'የሰዋስው ማስታወሻ',
      englishTitle: 'Grammar Cheat Sheet',
      description: 'An expansive reference sheet summarizing SOV vs SVO constraints.',
      icon: FileText,
      iconColor: 'text-teal-600',
      bgColor: 'bg-teal-50 border-teal-100 hover:bg-teal-100/30'
    },
    {
      id: 'profile',
      geezTitle: 'የአባል መገለጫ',
      englishTitle: 'Profile & Badges',
      description: 'Check active learning streak metrics, scores, and rewards.',
      icon: User,
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-100 hover:bg-orange-100/30'
    },
    {
      id: 'android',
      geezTitle: 'ሞባይል Guide',
      englishTitle: 'Android Guide',
      description: 'Step-by-step instructions for offline integration on smartphones.',
      icon: Smartphone,
      iconColor: 'text-slate-600',
      bgColor: 'bg-slate-50 border-slate-200 hover:bg-slate-100/30'
    }
  ];

  // Dynamic score/XP tracker loaded from localStorage
  const savedScoresHistory = localStorage.getItem('ilkader_scores_history');
  let parsedScores = [];
  try {
    parsedScores = savedScoresHistory ? JSON.parse(savedScoresHistory) : [];
  } catch (e) {
    parsedScores = [];
  }
  const savedAdditionalXP = localStorage.getItem('ilkader_scores_xp');
  const additionalXP = savedAdditionalXP ? parseInt(savedAdditionalXP, 10) : 0;
  const streakCount = 1; // standard initial fallback
  const totalEarnedXP = parsedScores.reduce((sum: number, s: any) => sum + (s.score * 20), 100) + (streakCount * 50) + additionalXP;

  return (
    <div className="space-y-8 animate-fade-in text-left">
      
      {/* Visual Progress Dashboard & Greeting */}
      <div className="bg-linear-to-br from-emerald-950 via-teal-950 to-neutral-900 rounded-3xl p-6 text-white shadow-sm relative overflow-hidden">
        {/* Traditional Ethio Border Accent Design */}
        <div className="absolute top-0 right-0 w-2 h-full flex flex-col justify-between">
          <div className="bg-ethio-green h-1/3 w-full"></div>
          <div className="bg-ethio-gold h-1/3 w-full"></div>
          <div className="bg-ethio-red h-1/3 w-full"></div>
        </div>

        <div className="relative z-10 space-y-4">
          <div>
            <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-bold uppercase">
              Ethiopian Bilingual Accelerator
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white mt-1">
              ሰላም! ዛሬ ምን መማር ይፈልጋሉ? <span className="text-emerald-300 font-light font-sans text-base sm:text-lg block sm:inline sm:ml-1">(What do you want to learn today?)</span>
            </h2>
          </div>
          <p className="text-xs text-emerald-100/80 font-ethiopic leading-relaxed max-w-2xl">
            በአማርኛ እና በእንግሊዝኛ ሰዋስው መካከል ያለውን ተቃራኒ የዓረፍተ-ነገር አሰላለፍ (SOV vs SVO) በመረዳት ስህተት እንዳይሰሩ የሚረዳዎ ብቸኛ የእንግሊዝኛ ቋንቋ አጋዥ የልምምድ ማዕከል።
          </p>

          {/* Quick Metrics Bar inside the card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="space-y-0.5">
              <span className="text-[10px] text-emerald-300 font-mono uppercase block">Active Lesson</span>
              <span className="text-xs font-semibold font-ethiopic block truncate max-w-[140px]" title={selectedLesson.englishTitle}>
                {selectedLesson.englishTitle}
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] text-emerald-300 font-mono uppercase block">Completed Units</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold">
                  {completedLessons.length} / {LESSONS.length}
                </span>
              </div>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] text-emerald-300 font-mono uppercase block">Total Level Earnings</span>
              <div className="flex items-center gap-1">
                <Trophy className="h-3.5 w-3.5 text-amber-300" />
                <span className="text-xs font-bold font-mono text-amber-200">
                  {totalEarnedXP} XP
                </span>
              </div>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] text-emerald-300 font-mono uppercase block">System Role</span>
              <div className="flex items-center gap-1">
                <Award className="h-3.5 w-3.5 text-amber-300" />
                <span className="text-[11px] font-bold font-mono tracking-wider text-amber-200">Bilingual Learner</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPREHENSIVE LEARNING AREAS BENTO MENU GRID */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold text-gray-800 font-display uppercase tracking-wider">
            የመማሪያ መንገዶች (Bilingual Practice Areas Menu)
          </h3>
          <p className="text-xs text-gray-400 font-ethiopic mt-0.5">
            ከታች ካሉት የመማሪያ ክፍሎች አንዱን በመጫን ልምምድዎን በቀጥታ መጀመር ይችላሉ።
          </p>
        </div>

        {/* SECTION 1: Core Syllabus Module path */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono font-bold text-[#008855] block uppercase tracking-wider">
            1. Core Syllabus Pathway (ቀጥተኛ መሠረታዊ ሰዋስው)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PATHWAY.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`p-4 rounded-3xl border text-left cursor-pointer transition flex flex-col justify-between gap-4 select-none ${item.bgColor}`}
                >
                  <div className={`p-2 w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0 ${item.iconColor} shadow-xs`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-gray-900 font-ethiopic leading-snug">{item.geezTitle}</h4>
                    <p className="text-[10px] font-bold text-gray-600 font-display uppercase tracking-tight">{item.englishTitle}</p>
                    <p className="text-[10.5px] text-gray-500 font-medium leading-relaxed pt-1">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: Advanced Practice Labs */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono font-bold text-purple-700 block uppercase tracking-wider">
            2. Language & Practice Labs (ልዩ ልምምዶች እና መለኪያ ማዕከላት)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRACTICE_LABS.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`p-4 rounded-3xl border text-left cursor-pointer transition flex flex-col justify-between gap-4 select-none ${item.bgColor}`}
                >
                  <div className={`p-2 w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0 ${item.iconColor} shadow-xs`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-gray-900 font-ethiopic leading-snug">{item.geezTitle}</h4>
                    <p className="text-[10px] font-bold text-gray-500 font-display uppercase tracking-tight">{item.englishTitle}</p>
                    <p className="text-[10.5px] text-gray-500 font-medium leading-relaxed pt-1">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: Personal Registry & Guides */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono font-bold text-neutral-550 block uppercase tracking-wider">
            3. Personal Registry & Tools (የግል ማጣቀሻዎች እና መዛግብት)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PERSONAL_REGISTRY.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`p-4 rounded-3xl border text-left cursor-pointer transition flex flex-col justify-between gap-4 select-none ${item.bgColor}`}
                >
                  <div className={`p-2 w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0 ${item.iconColor} shadow-xs`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-gray-900 font-ethiopic leading-snug">{item.geezTitle}</h4>
                    <p className="text-[10px] font-bold text-gray-500 font-display uppercase tracking-tight">{item.englishTitle}</p>
                    <p className="text-[10.5px] text-gray-500 font-medium leading-relaxed pt-1">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Course Unit Select lists - beautiful premium gold and green traditional card styles */}
      <div className="pt-4 border-t border-[#E6E4DF]">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-0.5">
            <h3 className="text-xs font-bold text-gray-800 font-display uppercase tracking-wider">
              የመማሪያ ምዕራፎች (Unit Modules Catalog)
            </h3>
            <p className="text-[11px] text-gray-400 font-ethiopic">
              የሚፈልጉትን ምዕራፍ ከታች በመምረጥ የዕለቱን ትምህርት እቅድ መቀየር ይችላሉ።
            </p>
          </div>
          <span className="text-[10px] text-gray-500 font-mono uppercase font-bold shrink-0">SELECT TO STUDY</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LESSONS.map((lesson) => {
            const isSelected = selectedLesson.id === lesson.id;
            const isDone = completedLessons.includes(lesson.id);
            const isGrammarTab = lesson.id.includes('grammar');

            return (
              <div
                key={lesson.id}
                onClick={() => {
                  onSelectLesson(lesson);
                  onSelectTab('study');
                }}
                className={`group p-6 pb-5 rounded-3xl border-b-4 transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? isGrammarTab 
                      ? 'border-[#FFCD00] bg-white shadow-md scale-[1.01] ring-1 ring-[#FFCD00]/20' 
                      : 'border-[#008855] bg-white shadow-md scale-[1.01] ring-1 ring-[#008855]/20'
                    : 'border-[#E6E4DF] bg-white hover:border-gray-400 hover:shadow-xs'
                }`}
              >
                <div className="flex justify-between items-start mb-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    isGrammarTab 
                      ? 'bg-[#FFCD00]/10 text-[#997B00] border border-[#FFCD00]/30' 
                      : 'bg-[#F0F7F4] text-[#008855] border border-[#008855]/25'
                  }`}>
                    {lesson.difficulty}
                  </span>

                  {isDone && (
                    <span className="h-5 w-5 bg-[#008855] text-white rounded-full flex items-center justify-center">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-[#1A1A1A] font-ethiopic leading-snug group-hover:text-[#008855] transition">
                  {lesson.geezTitle}
                </h4>
                <p className="text-xs font-semibold text-gray-600 font-display tracking-tight mt-1">
                  {lesson.englishTitle}
                </p>

                <p className="text-[11px] text-slate-500 font-ethiopic mt-2 leading-relaxed">
                  {lesson.descriptionAmharic}
                </p>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-gray-450">
                    {lesson.flashcards.length} cards · {lesson.wordArrangers.length} levels
                  </span>
                  <span className="text-xs font-bold text-[#008855] group-hover:translate-x-1 duration-150 transform flex items-center gap-0.5 font-display">
                    <span>ጥናቱ ጀምር</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
