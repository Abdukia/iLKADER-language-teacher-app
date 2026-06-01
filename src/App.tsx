import React, { useState, useEffect } from 'react';
import { LESSONS } from './data/lessons';
import { Lesson, UserQuizScore } from './types';
import BannerTraditional from './components/BannerTraditional';
import HomeHub from './components/HomeHub';
import LessonView from './components/LessonView';
import GrammarPractice from './components/GrammarPractice';
import ChatTutor from './components/ChatTutor';
import LoginAuth from './components/LoginAuth';
import QuizView from './components/QuizView';
import SpellingView from './components/SpellingView';
import AndroidGuide from './components/AndroidGuide';
import UserProfileView from './components/UserProfileView';
import GrammarCheatSheet from './components/GrammarCheatSheet';

// Advanced Practice Lab Imports
import SpeechCoach from './components/SpeechCoach';
import SRSDeck from './components/SRSDeck';
import ComprehensionLab from './components/ComprehensionLab';

// Firebase core configuration
import { auth, db, OperationType, handleFirestoreError } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';

import { 
  HelpCircle, 
  BookOpen, 
  GraduationCap, 
  MessageSquare, 
  Sparkles, 
  Trophy, 
  Smartphone, 
  Globe, 
  Flame, 
  CheckCircle2, 
  Award, 
  Languages,
  User,
  FileText,
  Mic,
  Layers,
  PlayCircle,
  LayoutDashboard
} from 'lucide-react';

export default function App() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(LESSONS[0]);
  const [activeTab, setActiveTab] = useState<
    'home' | 'study' | 'game' | 'chat' | 'quiz' | 'spelling' | 'android' | 'profile' | 'cheatsheet' | 'pronounce' | 'srs' | 'comprehension'
  >('home');
  
  // Custom authentication states
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ilkader_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [scores, setScores] = useState<UserQuizScore[]>(() => {
    try {
      const saved = localStorage.getItem('ilkader_scores_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  
  // Learning pathway state:
  // 'en-for-am' = English for Amharic Speakers (Default)
  // 'am-for-en' = Amharic for English Speakers
  const [learningPathway, setLearningPathway] = useState<'en-for-am' | 'am-for-en'>('en-for-am');
  
  const [streakCount, setStreakCount] = useState(1);
  const [quizScoreCard, setQuizScoreCard] = useState<{score: number, total: number} | null>(null);

  // Subscribe to real Firebase authentication events
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user.email);
        setStreakCount(3); // Bump streak on authentication to mimic server reward!
        
        try {
          const uId = user.uid;
          
          // Fetch Cloud Quiz scores
          const scorePath = `users/${uId}/scores`;
          const scoreCollectRef = collection(db, 'users', uId, 'scores');
          const scoresSnapshot = await getDocs(scoreCollectRef).catch(err => {
            handleFirestoreError(err, OperationType.LIST, scorePath);
            throw err;
          });
          const fetchedScores: UserQuizScore[] = [];
          scoresSnapshot.forEach((doc) => {
            const data = doc.data();
            fetchedScores.push({
              id: doc.id,
              lessonId: data.lessonId,
              lessonTitle: data.lessonTitle || 'Untitled Module',
              score: data.score,
              total: data.total,
              pct: data.pct,
              timestamp: data.timestamp
            });
          });
          if (fetchedScores.length > 0) {
            setScores(fetchedScores);
            localStorage.setItem('ilkader_scores_history', JSON.stringify(fetchedScores));
          }

          // Fetch Cloud Completed Lessons
          const completePath = `users/${uId}/completedLessons`;
          const completionRef = collection(db, 'users', uId, 'completedLessons');
          const completedSnapshot = await getDocs(completionRef).catch(err => {
            handleFirestoreError(err, OperationType.LIST, completePath);
            throw err;
          });
          const fetchedCompletions: string[] = [];
          completedSnapshot.forEach((doc) => {
            fetchedCompletions.push(doc.id);
          });
          if (fetchedCompletions.length > 0) {
            setCompletedLessons(fetchedCompletions);
            localStorage.setItem('ilkader_completed_lessons', JSON.stringify(fetchedCompletions));
          }

          // Fetch Profile totals (XP)
          const userDocRef = doc(db, 'users', uId);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const profileData = userDocSnap.data();
            if (profileData.totalXP) {
              const currentSessionXP = profileData.totalXP - 100;
              localStorage.setItem('ilkader_scores_xp', String(Math.max(0, currentSessionXP)));
            }
          }
        } catch (err) {
          console.error('Error synchronizing user dataset from firestore:', err);
        }
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleCompletePractice = async () => {
    const updated = [...completedLessons];
    if (!updated.includes(selectedLesson.id)) {
      updated.push(selectedLesson.id);
      setCompletedLessons(updated);
      localStorage.setItem('ilkader_completed_lessons', JSON.stringify(updated));

      // Sync practice checkmark into Cloud Firestore
      if (auth.currentUser) {
        const uId = auth.currentUser.uid;
        const targetPath = `users/${uId}/completedLessons/${selectedLesson.id}`;
        try {
          await setDoc(doc(db, 'users', uId, 'completedLessons', selectedLesson.id), {
            lessonId: selectedLesson.id,
            completedAt: new Date().toISOString()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, targetPath);
        }
      }
    }
    // Turn automatic progression on
    setActiveTab('spelling');
  };

  const handleLogin = (email: string) => {
    // onAuthStateChanged handler takes care of setting User email and synchronizing records
    setActiveTab('profile'); // Seamless redirect to profile tab upon login
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Firebase Auth sign out failure:', err);
    }
    setCurrentUser(null);
  };

  const handleCompleteSpelling = () => {
    setActiveTab('quiz');
  };

  const handleClearHistory = () => {
    setScores([]);
    localStorage.removeItem('ilkader_scores_history');
  };

  const handleCompleteQuiz = async (score: number, total: number) => {
    setQuizScoreCard({ score, total });
    
    // Add completed lesson state
    const updatedLessons = [...completedLessons];
    if (!updatedLessons.includes(selectedLesson.id)) {
      updatedLessons.push(selectedLesson.id);
      setCompletedLessons(updatedLessons);
      localStorage.setItem('ilkader_completed_lessons', JSON.stringify(updatedLessons));

      // Synchronize completion
      if (auth.currentUser) {
        const uId = auth.currentUser.uid;
        const targetPath = `users/${uId}/completedLessons/${selectedLesson.id}`;
        try {
          await setDoc(doc(db, 'users', uId, 'completedLessons', selectedLesson.id), {
            lessonId: selectedLesson.id,
            completedAt: new Date().toISOString()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, targetPath);
        }
      }
    }

    // Save individual score attempt in history
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const scoreId = `scr-${Date.now()}`;
    const timestampFormatted = new Date().toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    const newScore: UserQuizScore = {
      id: scoreId,
      lessonId: selectedLesson.id,
      lessonTitle: selectedLesson.englishTitle,
      score,
      total,
      pct,
      timestamp: timestampFormatted
    };

    const updatedScores = [newScore, ...scores];
    setScores(updatedScores);
    localStorage.setItem('ilkader_scores_history', JSON.stringify(updatedScores));

    // Save quiz attempt on Cloud Firestore
    if (auth.currentUser) {
      const uId = auth.currentUser.uid;
      const targetPath = `users/${uId}/scores/${scoreId}`;
      try {
        await setDoc(doc(db, 'users', uId, 'scores', scoreId), {
          lessonId: selectedLesson.id,
          lessonTitle: selectedLesson.englishTitle,
          score,
          total,
          pct,
          timestamp: timestampFormatted,
          createdAt: new Date().toISOString()
        });

        // Award XP and increment totalXP count inside profile
        const earnedXP = score * 20 + 50; 
        const userRef = doc(db, 'users', uId);
        const userDoc = await getDoc(userRef);
        let profileData = {};
        let currentXP = 100;
        if (userDoc.exists()) {
          profileData = userDoc.data();
          currentXP = (profileData as any).totalXP || 100;
        }
        await setDoc(userRef, {
          ...profileData,
          totalXP: currentXP + earnedXP,
          updatedAt: new Date().toISOString()
        }, { merge: true });

        // Save incremental session XP index locally as well
        const savedAdditionalXP = localStorage.getItem('ilkader_scores_xp');
        const additionalXP = savedAdditionalXP ? parseInt(savedAdditionalXP, 10) : 0;
        localStorage.setItem('ilkader_scores_xp', String(additionalXP + earnedXP));

      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, targetPath);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 pb-20 select-none">
      
      {/* Top Banner with visual traditional details */}
      <BannerTraditional />

      {/* Top Toolbar: Bidirectional Toggle + Native Login Gate */}
      <div className="bg-white border-b border-[#E6E4DF] sticky top-0 z-30 shadow-xs text-left">
        <div className="max-w-5xl mx-auto px-4 py-3 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          
          {/* Bidirectional Toggle Selector Card */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#F0F7F4] text-[#008855] rounded-xl border border-[#008855]/10 shrink-0">
              <Globe className="h-4 w-4" />
            </div>
            <div className="flex bg-neutral-100 p-1 rounded-2xl border border-gray-200">
              <button
                onClick={() => setLearningPathway('en-for-am')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                  learningPathway === 'en-for-am'
                    ? 'bg-[#008855] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>አማርኛ ⇆ English</span>
              </button>
              <button
                onClick={() => setLearningPathway('am-for-en')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                  learningPathway === 'am-for-en'
                    ? 'bg-[#FFCD00] text-amber-950 shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Languages className="h-3 w-3" />
                <span>English ⇆ Amharic (Learn Amharic)</span>
              </button>
            </div>
          </div>

          {/* User Auth Portal */}
          <div className="flex items-center gap-3 justify-end">
            <LoginAuth 
              currentUser={currentUser}
              onLoginSuccess={handleLogin}
              onLogout={handleLogout}
            />
          </div>

        </div>
      </div>

      {/* Main Container Grid */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
        
        {/* Dynamic Instructional Banner for Amharic Learners */}
        {learningPathway === 'am-for-en' && (
          <div className="mb-6 p-4.5 bg-amber-50 border border-amber-200 rounded-3xl flex gap-3 text-amber-950 animate-fade-in text-left">
            <div className="h-10 w-10 rounded-full bg-[#FFCD00]/20 flex items-center justify-center text-lg shrink-0">
              💡
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider font-mono text-[#997B00]">AMHARIC FOR ENGLISH SPEAKERS ENABLED</p>
              <p className="text-xs mt-0.5 leading-relaxed">
                Welcome! Next to English sentences, we have enabled Amharic verb-ending (SOV structure) tips with transliterated pronunciations (e.g., <em>"Mets'haf taneballech"</em>) and vocabulary cards to help you write Amharic correctly.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Dashboard List and Metrics Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick dashboard hub info */}
            <div className="bg-white p-6 rounded-3xl border border-[#E6E4DF] shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-gray-400 font-bold uppercase">LEARNER METRICS</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-[#E6E4DF]">
                  <p className="text-[9px] font-mono tracking-wider text-gray-405 block uppercase">streak</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Flame className="h-4.5 w-4.5 text-amber-500 fill-amber-400" />
                    <span className="text-sm font-bold font-display">{streakCount} Days</span>
                  </div>
                </div>

                <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-[#E6E4DF]">
                  <p className="text-[9px] font-mono tracking-wider text-gray-405 block uppercase">completed</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#008855]" />
                    <span className="text-sm font-bold font-display">{completedLessons.length} units</span>
                  </div>
                </div>
              </div>

              {/* Grouped Professional Navigation Sidebar Menu */}
              <div className="pt-2 border-t border-[#E6E4DF] space-y-4">
                
                {/* Category 1: CORE PATHWAY */}
                <div className="space-y-1">
                  <span className="text-[8.5px] font-mono font-bold text-gray-400 block uppercase tracking-wider pl-1 mb-1">
                    Core Pathway (ቀጥተኛ ትምህርት)
                  </span>

                  <button
                    onClick={() => setActiveTab('home')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'home' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <LayoutDashboard className="h-4 w-4" />
                      <span className="font-ethiopic font-semibold">አጠቃላይ ማውጫ (Dashboard Home)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">Home</span>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('study')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'study' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <BookOpen className="h-4 w-4" />
                      <span className="font-ethiopic font-medium">የዕለቱ ትምህርት (Lesson View)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">Unit</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('game')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'game' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <GraduationCap className="h-4 w-4" />
                      <span className="font-ethiopic font-medium">የሰዋስው ልምምድ (Grammar Arrange)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">SVO</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('spelling')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'spelling' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ethiopic font-medium">የፊደል አጻጻፍ (Spelling Words)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">Words</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'quiz' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <Trophy className="h-4 w-4" />
                      <span className="font-ethiopic font-medium">የምዘና ጥያቄዎች (Unit Quiz)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#FFCD00]/20 text-[#997B00] px-2 py-0.5 rounded-full">Exam</span>
                  </button>
                </div>

                {/* Category 2: THE PRACTICE LABS */}
                <div className="space-y-1">
                  <span className="text-[8.5px] font-mono font-bold text-gray-400 block uppercase tracking-wider pl-1 mb-1">
                    Practice Labs (ልዩ የስልጠና ማዕከል)
                  </span>

                  <button
                    onClick={() => setActiveTab('pronounce')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'pronounce' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <Mic className="h-4 w-4" />
                      <span className="font-ethiopic font-semibold">የአጠራር አሰልጣኝ (Accent Coach)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#FFCD00]/25 text-amber-950 px-2 py-0.5 rounded-full">Speech</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('srs')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'srs' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <Layers className="h-4 w-4" />
                      <span className="font-ethiopic font-semibold">የማስታወሻ ደብተር (SRS Deck)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">Spaced</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('comprehension')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'comprehension' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <PlayCircle className="h-4 w-4" />
                      <span className="font-ethiopic font-semibold">የግንዛቤ ማጎልበቻ (Comprehension)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">Audio</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('chat')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'chat' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <MessageSquare className="h-4 w-4" />
                      <span className="font-ethiopic font-semibold">የውይይት መለማመጃ AI (Speak Agent)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-green-100 text-green-950 px-2 py-0.5 rounded-full">AI</span>
                  </button>
                </div>

                {/* Category 3: PERSONAL HUB */}
                <div className="space-y-1">
                  <span className="text-[8.5px] font-mono font-bold text-gray-400 block uppercase tracking-wider pl-1 mb-1">
                    Personal Hub (የግል መዝገብ)
                  </span>

                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'profile' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <User className="h-4 w-4" />
                      <span className="font-ethiopic font-medium">የአባል መገለጫ (Profile & Badges)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">XP</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('cheatsheet')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'cheatsheet' ? 'bg-[#F0F7F4] text-[#008855] font-bold border-l-4 border-[#008855]/60' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <FileText className="h-4 w-4 text-[#008855]" />
                      <span className="font-ethiopic font-medium">የሰዋስው ማስታወሻ (Cheat Sheet)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-[#008855]/10 px-2 py-0.5 rounded-full">SVO</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('android')}
                    className={`w-full p-2.5 rounded-xl flex items-center justify-between font-display transition ${
                      activeTab === 'android' ? 'bg-neutral-900 text-white font-bold border-l-4 border-amber-400' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <Smartphone className="h-4 w-4 text-[#FFCD00]" />
                      <span className="font-ethiopic font-medium">ሞባይል እና App Store (Android Guide)</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-amber-400 text-neutral-900 px-2 py-0.5 rounded-full">Store</span>
                  </button>
                </div>

              </div>

            </div>

            {/* Quick Catalog Unit selector block */}
            <div className="bg-white p-5 rounded-3xl border border-[#E6E4DF] shadow-xs text-left">
              <span className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider mb-3">SELECT UNITS / ምዕራፍ ምረጥ</span>
              <div className="space-y-2.5">
                {LESSONS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      setSelectedLesson(l);
                      setActiveTab('study');
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs font-semibold leading-relaxed transition shadow-xs ${
                      selectedLesson.id === l.id
                        ? 'border-[#008855] bg-[#F0F7F4]/40 font-bold text-slate-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-ethiopic">{l.geezTitle}</p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{l.englishTitle}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Amharic User Manual Sidebar card */}
            <div className="bg-white p-5 rounded-3xl border border-[#E6E4DF] shadow-xs text-left">
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <HelpCircle className="h-4 w-4 text-[#008855]" />
                <span>HELP DESK / የአጠቃቀም መመሪያ</span>
              </h4>
              <p className="text-xs text-gray-700 font-bold font-display tracking-tight">እንኳን ወደ iLKADER በሰላም መጡ!</p>
              <ul className="mt-3 space-y-2.5 text-[11px] text-gray-500 font-ethiopic leading-relaxed list-disc list-inside">
                <li><strong className="text-amber-800">ትምህርት ለመጀመር፦</strong> የሚመጣውን የዕለቱ ትምህርት ካርድ ወይም ምዕራፍ ይጫኑ።</li>
                <li><strong className="text-emerald-800">የሰዋስው ልምምድ፦</strong> የቃላቱን ቅደም ተከተል በSVO (ባለቤት + ግስ + ተሳቢ) ስርዓት ያስተካክሉ።</li>
                <li><strong className="text-indigo-800 font-display">የፊደል አጻጻፍ እና የምዘና ጥያቄዎች፦</strong> እያንዳንዱ ምዕራፍ ራሱን የቻለ አጻጻፍና ማጥለያ ጥያቄ አለው።</li>
              </ul>
            </div>
          </div>

          {/* Active Workspace Column */}
          <div className="lg:col-span-8">
            
            {activeTab === 'home' && (
              <HomeHub 
                selectedLesson={selectedLesson}
                onSelectLesson={setSelectedLesson}
                activeTab={activeTab}
                onSelectTab={setActiveTab}
                completedLessons={completedLessons}
              />
            )}

            {activeTab === 'study' && (
              <LessonView 
                lesson={selectedLesson} 
                onStartPractice={() => setActiveTab('game')}
              />
            )}

            {activeTab === 'game' && (
              <GrammarPractice 
                lesson={selectedLesson} 
                onComplete={handleCompletePractice}
              />
            )}

            {activeTab === 'spelling' && (
              <SpellingView 
                lesson={selectedLesson}
                onCompleteSpelling={handleCompleteSpelling}
              />
            )}

            {activeTab === 'quiz' && (
              <QuizView 
                lesson={selectedLesson}
                onCompleteQuiz={handleCompleteQuiz}
              />
            )}

            {activeTab === 'chat' && (
              <ChatTutor 
                lesson={selectedLesson}
              />
            )}

            {activeTab === 'profile' && (
              <UserProfileView 
                currentUser={currentUser}
                scores={scores}
                onClearHistory={handleClearHistory}
                learningPathway={learningPathway}
                setLearningPathway={setLearningPathway}
                streakCount={streakCount}
              />
            )}

            {activeTab === 'android' && (
              <AndroidGuide />
            )}

            {activeTab === 'cheatsheet' && (
              <GrammarCheatSheet />
            )}

            {/* Advanced Practice Labs View Renderers */}
            {activeTab === 'pronounce' && (
              <SpeechCoach 
                lesson={selectedLesson}
              />
            )}

            {activeTab === 'srs' && (
              <SRSDeck />
            )}

            {activeTab === 'comprehension' && (
              <ComprehensionLab />
            )}

          </div>

        </div>

      </main>
    </div>
  );
}
