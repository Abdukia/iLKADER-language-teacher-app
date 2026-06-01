import React, { useState, useEffect } from 'react';
import { UserQuizScore, UserProfile } from '../types';
import { 
  User, 
  Award, 
  Calendar, 
  Trash2, 
  CheckCircle, 
  Sparkles, 
  ShieldCheck, 
  Flame, 
  BookOpen, 
  Grid, 
  BarChart4, 
  Languages, 
  BookMarked,
  HelpCircle,
  Gem
} from 'lucide-react';

interface UserProfileViewProps {
  currentUser: string | null;
  scores: UserQuizScore[];
  onClearHistory: () => void;
  learningPathway: 'en-for-am' | 'am-for-en';
  setLearningPathway: (path: 'en-for-am' | 'am-for-en') => void;
  streakCount: number;
}

const AVATARS = [
  { id: 'lion', emoji: '🦁', name: 'አንበሳ (Lion)' },
  { id: 'coffee', emoji: '☕', name: 'ቡና (Coffee)' },
  { id: 'runner', emoji: '🏃', name: 'ሯጭ (Runner)' },
  { id: 'star', emoji: '🌟', name: 'ኮከብ (Star)' },
  { id: 'book', emoji: '📚', name: 'አንባቢ (Reader)' },
  { id: 'crown', emoji: '👑', name: 'ዘውድ (Crown)' }
];

export default function UserProfileView({ 
  currentUser, 
  scores, 
  onClearHistory,
  learningPathway,
  setLearningPathway,
  streakCount
}: UserProfileViewProps) {
  
  // Local profile persistence
  const [profile, setProfile] = useState<UserProfile>({
    email: currentUser || 'guest@ilkader.com',
    displayName: '',
    avatarId: 'star',
    nativeLanguage: learningPathway === 'en-for-am' ? 'Amharic' : 'English',
    totalXP: 0,
    joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState('star');

  // Dynamic state checks for achievements
  const [hasOfflineLessons, setHasOfflineLessons] = useState(false);
  const [hasCustomSrs, setHasCustomSrs] = useState(false);

  // Load and sync interactive user profile from localStorage or fallback
  useEffect(() => {
    const userKey = currentUser ? `ilkader_profile_${currentUser}` : 'ilkader_profile_guest';
    const saved = localStorage.getItem(userKey);
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(prev => ({
          ...prev,
          ...parsed,
          email: currentUser || 'guest@ilkader.com'
        }));
        setEditName(parsed.displayName || (currentUser ? currentUser.split('@')[0] : 'Guest Learner'));
        setEditAvatar(parsed.avatarId || 'star');
      } catch (e) {
        resetToDefault();
      }
    } else {
      resetToDefault();
    }

    // Check offline simulation status in storage for dynamic unlock of the badge
    let storedOffline = false;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("ilkader_offline_lesson_")) {
        storedOffline = true;
        break;
      }
    }
    setHasOfflineLessons(storedOffline);

    const srsData = localStorage.getItem('ilkader_srs_deck_v1');
    setHasCustomSrs(!!srsData);

  }, [currentUser]);

  const resetToDefault = () => {
    const defaultName = currentUser ? currentUser.split('@')[0] : 'አስተዋይ ተማሪ (Guest)';
    setProfile(prev => ({
      ...prev,
      email: currentUser || 'guest@ilkader.com',
      displayName: defaultName,
      avatarId: 'star',
      nativeLanguage: learningPathway === 'en-for-am' ? 'Amharic' : 'English',
      joinDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    }));
    setEditName(defaultName);
    setEditAvatar('star');
  };

  // Compute stats
  const savedAdditionalXP = localStorage.getItem('ilkader_scores_xp');
  const additionalXP = savedAdditionalXP ? parseInt(savedAdditionalXP, 10) : 0;
  const totalXP = scores.reduce((sum, s) => sum + (s.score * 20), 100) + (streakCount * 50) + additionalXP;
  const totalQuizzes = scores.length;
  const averagePct = totalQuizzes > 0 
    ? Math.round(scores.reduce((sum, s) => sum + s.pct, 0) / totalQuizzes) 
    : 0;
  
  const selectedAvatar = AVATARS.find(a => a.id === profile.avatarId) || AVATARS[3];

  const handleSaveProfile = () => {
    const userKey = currentUser ? `ilkader_profile_${currentUser}` : 'ilkader_profile_guest';
    const updated = {
      ...profile,
      displayName: editName.trim() || 'Guest Learner',
      avatarId: editAvatar
    };
    
    localStorage.setItem(userKey, JSON.stringify(updated));
    setProfile(updated);
    setIsEditing(false);
  };

  // Rank titles based on simulated XP calculation
  const getRankName = (xp: number) => {
    if (xp < 300) return { am: 'ልምምድ ጀማሪ', en: 'Ethio Cadet' };
    if (xp < 600) return { am: 'ታታሪ አጥኚ', en: 'Phrase Navigator' };
    if (xp < 1100) return { am: 'የቋንቋ መርከበኛ', en: 'Grammar Voyager' };
    return { am: 'የአማርኛ-እንግሊዝኛ ሊቅ', en: 'Bilingual Sage 🏆' };
  };

  const rank = getRankName(totalXP);

  // Dynamic Achievements list
  const ACHIEVEMENTS = [
    { id: 'streak_1', title: 'Daily Flame (የዕለት እሳት)', desc: 'Maintain an active daily streak.', icon: '🔥', unlocked: streakCount > 0 },
    { id: 'svo_genius', title: 'Grammar Shield (የሰዋስው ጀግና)', desc: 'Pass at least 1 unit query evaluation successfully.', icon: '🛡️', unlocked: totalQuizzes > 0 && averagePct >= 50 },
    { id: 'srs_retention', title: 'Memory Sage (የማስታወስ አዋቂ)', desc: 'Active Spaced Repetition deck saved in local storage.', icon: '🧠', unlocked: hasCustomSrs },
    { id: 'offline_voyager', title: 'Offline Guard (ከመስመር ውጭ አጥኚ)', desc: 'Download standard daily module for reliable offline practice.', icon: '💾', unlocked: hasOfflineLessons },
    { id: 'apex_legend', title: 'Bilingual Sage (የሁለትዮሽ ሊቅ)', desc: 'Amass over 500 total bilingual study points.', icon: '👑', unlocked: totalXP >= 500 }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Profile Card Header with custom background matching theme */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs">
        
        <div className="h-28 bg-linear-to-r from-emerald-950 via-teal-900 to-[#1A1A1A] relative">
          {/* Traditional Accent Strip */}
          <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
            <div className="bg-ethio-green h-1/3 w-full"></div>
            <div className="bg-ethio-gold h-1/3 w-full"></div>
            <div className="bg-ethio-red h-1/3 w-full"></div>
          </div>
          <span className="absolute bottom-3 left-4 text-[10px] font-mono text-white/50 bg-black/30 px-3 py-1 rounded-full uppercase tracking-widest">
            {currentUser ? 'Verified Member Account' : 'Guest Account Profile'}
          </span>
        </div>

        <div className="p-6 pt-0 relative">
          {/* Avatar and Info Row */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 sm:mb-2 text-left">
            <div className="w-20 h-20 rounded-2xl bg-[#FAF9F6] border-4 border-white flex items-center justify-center text-4xl shadow-md shrink-0 relative">
              {selectedAvatar.emoji}
              <span className="absolute -bottom-1 -right-1 bg-green-500 rounded-full w-4 h-4 border-2 border-white"></span>
            </div>

            <div className="grow space-y-1">
              {!isEditing ? (
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-gray-900 font-display">
                    {profile.displayName || 'Guest Learner'}
                  </h3>
                  <button 
                    onClick={() => setIsEditing(true)} 
                    className="text-xs text-[#008855] font-bold hover:underline py-1 px-2.5 rounded-lg bg-[#FAF9F6] border border-[#E6E4DF] cursor-pointer"
                  >
                    ማስተካከያ (Edit)
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Enter name"
                    className="p-1 px-2.5 text-sm border-2 border-[#E6E4DF] rounded-xl focus:ring-1 focus:ring-[#008855] focus:outline-hidden text-gray-800 bg-[#FAF9F6]"
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={handleSaveProfile} 
                      className="px-3 py-1 bg-[#008855] text-white font-bold text-xs rounded-xl hover:bg-[#00774a] cursor-pointer"
                    >
                      አድን (Save)
                    </button>
                    <button 
                      onClick={() => setIsEditing(false)} 
                      className="px-3 py-1 bg-gray-100 font-bold text-xs rounded-xl hover:bg-gray-200 text-gray-600 cursor-pointer"
                    >
                      አቋርጥ
                    </button>
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-400 font-mono flex items-center gap-1.5 pt-0.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Born: {profile.joinDate} • Current Role: {profile.email}</span>
              </p>
            </div>
          </div>

          {/* Avatar edit drawer, if in edit mode */}
          {isEditing && (
            <div className="mt-4 p-4 bg-gray-50/50 rounded-2xl border border-[#E6E4DF] space-y-2 text-left animate-fade-in">
              <span className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">CHOOSE NEW AVATAR (አምሳያ ይምረጡ)</span>
              <div className="flex flex-wrap gap-2.5">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setEditAvatar(avatar.id)}
                    className="p-2.5 rounded-xl text-xl flex flex-col items-center gap-1 border border-gray-200 bg-white hover:border-gray-300 transition cursor-pointer"
                  >
                    <span>{avatar.emoji}</span>
                    <span className="text-[8px] text-gray-500">{avatar.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Rank Ribbon bar */}
          <div className="mt-4 pt-4 border-t border-[#E6E4DF] flex flex-wrap gap-3 items-center justify-between text-left">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-[9px] font-mono text-gray-400 font-bold uppercase leading-none">CURRENT LEVEL BADGE</p>
                <p className="text-xs font-bold text-amber-900 font-ethiopic">
                  {rank.am} <span className="font-sans text-gray-505 font-medium">({rank.en})</span>
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[9px] font-mono text-gray-400 font-bold uppercase leading-none">NATIVE SYSTEM SETTING</p>
              <div className="flex items-center gap-1 text-xs font-bold text-[#008855] mt-0.5">
                <Languages className="h-3.5 w-3.5" />
                <span>{learningPathway === 'en-for-am' ? 'Amharic Speaker' : 'English Speaker'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Metrics Statistics row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Total Points */}
        <div className="bg-white p-5 rounded-3xl border border-[#E6E4DF] text-left space-y-1 shadow-xs">
          <p className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">TOTAL EXPERIENCE POINTS</p>
          <div className="flex items-baseline gap-1.5 pt-1">
            <span className="text-2xl font-black text-gray-900">{totalXP}</span>
            <span className="text-xs text-[#008855] font-bold font-mono">XP</span>
          </div>
          <p className="text-[10.5px] text-gray-500 font-ethiopic leading-normal">
            እያንዳንዱ ያጠናቀቁት ጥያቄ እና የዕለት ተዕለት ውጤት XP ይጨምራል።
          </p>
        </div>

        {/* Quizzes Taken */}
        <div className="bg-white p-5 rounded-3xl border border-[#E6E4DF] text-left space-y-1 shadow-xs">
          <p className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">QUIZZES COMPLETED</p>
          <div className="flex items-baseline gap-1.5 pt-1">
            <span className="text-2xl font-black text-gray-900">{totalQuizzes}</span>
            <span className="text-xs text-slate-500 font-semibold font-mono">attempts</span>
          </div>
          <p className="text-[10.5px] text-gray-500 font-ethiopic leading-normal">
            እስካሁን የተመዘገቡ የምዘና ፈተና ሙከራዎች ብዛት።
          </p>
        </div>

        {/* Average rate */}
        <div className="bg-white p-5 rounded-3xl border border-[#E6E4DF] text-left space-y-1 shadow-xs">
          <p className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">AVERAGE ACCURACY</p>
          <div className="flex items-baseline gap-1.5 pt-1">
            <span className="text-2xl font-black text-gray-900">{averagePct}%</span>
            <span className="text-xs text-amber-600 font-bold font-mono">Ratio</span>
          </div>
          <p className="text-[10.5px] text-gray-500 font-ethiopic leading-normal">
            በምዘና ላይ የሰጡት ትክክለኛ ምላሽ አማካይ መቶኛ።
          </p>
        </div>

      </div>

      {/* Gamified Achievements & Badges milestones Grid */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] p-5 space-y-3.5 shadow-xs">
        <div className="flex items-center gap-2">
          <Gem className="h-4.5 w-4.5 text-[#008855]" />
          <span className="text-[10px] font-mono text-gray-450 font-bold uppercase tracking-wider">
            BILINGUAL MILESTONES & REWARDS (ክህሎት ማረጋገጫ ባጆች)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((item) => (
            <div 
              key={item.id} 
              className={`p-3.5 rounded-2xl border flex items-center gap-3.5 transition-all text-left ${
                item.unlocked 
                  ? 'bg-linear-to-b from-[#F0F7F4]/30 to-white border-emerald-250' 
                  : 'bg-gray-50/50 border-gray-150 grayscale text-gray-450'
              }`}
            >
              <div className="text-2xl p-2 bg-white rounded-xl border border-gray-100 shrink-0 shadow-xs">
                {item.icon}
              </div>
              <div className="space-y-0.5">
                <span className={`text-xs font-bold leading-none block ${item.unlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                  {item.title}
                </span>
                <span className="text-[10px] text-gray-500 font-medium leading-tight block">
                  {item.desc}
                </span>
                <span className={`text-[8.5px] font-mono font-bold tracking-wider inline-block mt-1 ${item.unlocked ? 'text-[#008855]' : 'text-gray-400'}`}>
                  {item.unlocked ? '● UNLOCKED (+50 XP)' : '🔒 COGNITIVE LOCK'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Primary Scores Logs Section */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs">
        
        <div className="p-5 border-b border-[#E6E4DF] bg-linear-to-r from-[#FAF9F6] to-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-left">
            <div className="p-1.5 bg-[#FFCD00]/10 text-[#997B00] rounded-xl border border-[#FFCD00]/25">
              <Award className="h-4.5 w-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-bold font-display uppercase tracking-wider text-gray-800">Quiz Scores History (የውጤት መዝገብ)</h4>
              <p className="text-[10px] text-gray-400 font-mono">PERSISTED SECURELY IN YOUR BROWSER LOCALSTORAGE</p>
            </div>
          </div>

          {scores.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-[10.5px] text-red-500 hover:text-red-700 font-bold font-display flex items-center gap-1 hover:bg-red-50 py-1.5 px-3 rounded-xl border border-red-100 transition cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>መዝገብ አጥፋ (Clear Logs)</span>
            </button>
          )}
        </div>

        {scores.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <div className="h-12 w-12 bg-gray-50 border border-gray-150 text-gray-400 rounded-2xl flex items-center justify-center text-xl mx-auto shadow-xs">
              📊
            </div>
            <h5 className="text-xs font-bold text-gray-800 uppercase font-display">ምንም የውጤት መዝገብ የለም</h5>
            <p className="text-xs text-gray-400 font-ethiopic leading-relaxed max-w-sm mx-auto">
              እባክዎን ከላይ "የምዘና ጥያቄዎች (Unit Quiz)" ክፍል በመሄድ ፈተናዎቹን ይውሰዱ። ውጤትዎ እዚህ በኩራት ይቀመጣል!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-gray-50/50 border-b border-[#E6E4DF] text-gray-400 font-mono font-bold text-[9px] tracking-wider uppercase">
                  <th className="py-3.5 px-5">Chapter / Lesson Title</th>
                  <th className="py-3.5 px-3">Raw Score</th>
                  <th className="py-3.5 px-3">Accuracy</th>
                  <th className="py-3.5 px-3">Verdict</th>
                  <th className="py-3.5 px-5 text-right">Attempt Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E4DF]">
                {scores.map((scoreCard, idx) => {
                  const passed = scoreCard.pct >= 50;
                  return (
                    <tr key={scoreCard.id || idx} className="hover:bg-gray-50/50 transition duration-150">
                      
                      {/* Lesson title */}
                      <td className="py-3.5 px-5">
                        <p className="font-bold text-gray-800 font-display line-clamp-1">
                          {scoreCard.lessonTitle}
                        </p>
                        <p className="text-[10px] text-gray-400 font-mono uppercase mt-0.5">
                          ID: {scoreCard.lessonId}
                        </p>
                      </td>

                      {/* Score card fractional representation */}
                      <td className="py-3.5 px-3 font-mono font-black text-gray-900">
                        {scoreCard.score} <span className="text-gray-400 font-normal">/ {scoreCard.total}</span>
                      </td>

                      {/* Percentage accuracy rate slider */}
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-2">
                          <span className={`font-mono font-bold ${passed ? 'text-[#008855]' : 'text-amber-600'}`}>
                            {scoreCard.pct}%
                          </span>
                          <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                            <div 
                              className={`h-full rounded-full ${passed ? 'bg-[#008855]' : 'bg-amber-400'}`}
                              style={{ width: `${scoreCard.pct}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      {/* Level verdict message badge */}
                      <td className="py-3.5 px-3">
                        <span className={`inline-block text-[9.5px] font-bold font-ethiopic px-2.5 py-0.5 rounded-full border ${
                          passed
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                            : 'bg-amber-50 text-amber-800 border-amber-100'
                        }`}>
                          {passed ? 'ያለፈ (Pass)' : 'ድገም (Review)'}
                        </span>
                      </td>

                      {/* Attempt formatted timestamp value */}
                      <td className="py-3.5 px-5 text-right font-mono text-[10px] text-gray-450">
                        {scoreCard.timestamp}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
