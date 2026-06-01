import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Lesson } from '../types';
import { Send, Volume2, Languages, RefreshCw, Sparkles, GraduationCap, ArrowRight, HelpCircle, Briefcase, Coffee, Plane, User } from 'lucide-react';

interface ChatTutorProps {
  lesson: Lesson;
}

interface Scenario {
  id: string;
  title: string;
  geezTitle: string;
  emoji: string;
  context: string;
  welcomeEn: string;
  welcomeAm: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'general',
    title: 'General (አጠቃላይ)',
    geezTitle: 'አጠቃላይ ሰዋስው (SVO)',
    emoji: '🎓',
    context: 'General SVO grammar teaching, conversation, and English structure help.',
    welcomeEn: "Hello! I am iLKADER AI, your personalized English tutor. Let's practice general conversations. Ask me anything, or try writing a sentence!",
    welcomeAm: "ሰላም! እኔ iLKADER AI ረዳት መምህር ነኝ። አጠቃላይ ውይይት እንለማመድ፤ ራስዎን ያስተዋውቁ ወይም የሚፈልጉትን ይጠይቁኝ!"
  },
  {
    id: 'airport',
    title: 'Bole Airport (ቦሌ አየር ማረፊያ)',
    geezTitle: 'የጉምሩክና ደህንነት ዕቃዎች',
    emoji: '✈️',
    context: 'A realistic judgment-free airport roleplay partner simulating passport checks and baggage declarations at Bole Airport.',
    welcomeEn: "Welcome to Bole International Airport Customs. Please present your passport and ticket. Do you have any luggage to declare today?",
    welcomeAm: "እንኳን ወደ ቦሌ ዓለም አቀፍ አውሮፕላን ማረፊያ በሰላም መጡ! እባክዎን ፓስፖርትዎን ያሳዩኝ። ዛሬ የሚያሳውቁት ሻንጣ ወይም ዕቃ አለ?"
  },
  {
    id: 'buna',
    title: 'Coffee Ceremony (የቡና ሥነ-ሥርዓት)',
    geezTitle: 'የኢትዮጵያ ቡና ሥነ-ሥርዓት',
    emoji: '☕',
    context: 'A friendly community partner serving traditional Ethiopian coffee, describing the processes and welcoming guests in SVO English.',
    welcomeEn: "Welcome to our traditional coffee ceremony! Today we are roasting fresh beans. How do you take your coffee: black, or with sugar?",
    welcomeAm: "እንኳን ወደ ባህላዊ የቡና ስነ-ስርዓታችን በሰላም መጡ! ትኩስ ፍሬዎችን በመቁላት ላይ ነን። ቡናዎን እንዴት ይወዳሉ: ጥቁር ወይስ በስኳር?"
  },
  {
    id: 'interview',
    title: 'Job Interview (የስራ ቃለ-መጠይቅ)',
    geezTitle: 'ለንደን የሙያ መግቢያ ፈተና',
    emoji: '💼',
    context: 'A professional interviewer practicing interview questions, strengths, weaknesses, and habit discussions.',
    welcomeEn: "Thank you for attending the interview today. First, could you tell me a little about yourself and why you are interested in this bilingual role?",
    welcomeAm: "የዛሬውን የስራ ቃለ-መጠይቅ ስለተካፈሉ እናመሰግናለን። በመጀመሪያ፤ ስለራስዎ ጥቂት ቢያብራሩልን እና ለምን ይህን የሁለትዮሽ ቋንቋ ስራ እንደፈለጉት ቢገልጡልን?"
  }
];

export default function ChatTutor({ lesson }: ChatTutorProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('general');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showExplanationId, setShowExplanationId] = useState<string | null>('welcome');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentScenario = SCENARIOS.find(s => s.id === activeScenarioId) || SCENARIOS[0];

  // Initialize and switch scenarios smoothly
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: currentScenario.welcomeEn,
        explanation: currentScenario.welcomeAm,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setShowExplanationId('welcome');
  }, [activeScenarioId]);

  // Suggestions that users can click to see immediate SVO correction
  const SUGGESTIONS = [
    { label: 'He a book reads. (ስህተት አሰላለፍ)', text: 'He a book reads.' },
    { label: 'We coffee drink. (ስህተት አሰላለፍ)', text: 'We coffee drink.' },
    { label: 'I learn English. (ትክክል)', text: 'I learn English.' },
    { label: 'How are you? (ጤና ይስጥልኝ)', text: 'How are you?' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; // Slightly slower for better phonetics learning
      window.speechSynthesis.speak(utterance);
    }
  };

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_input: textToSend,
          lesson_context: `${currentScenario.title} Roleplay: ${currentScenario.context}. Selected Lesson: ${lesson.englishTitle}`,
          chat_history: messages.map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error('ተግባቢውን AI ማግኘት አልተቻለም (Could not connect to tutor)');
      }

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.english_response,
        explanation: data.amharic_explanation,
        isGrammarError: data.is_correction,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      // Auto expand explanation if it contains a grammar correction to help the user learn
      if (data.is_correction || data.amharic_explanation) {
        setShowExplanationId(aiMsg.id);
      }
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: "Sorry, I encountered a temporary connection issue. Please make sure your GEMINI_API_KEY is configured in Settings > Secrets or try again.",
        explanation: "ይቅርታ፣ ጊዜያዊ የግንኙነት ችግር አጋጥሞኛል። እባክዎን የ AI ማረጋገጫ ቁልፍ መዋቀሩን ያረጋግጡ ወይም ደግመው ይሞክሩ።",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const toggleExplanation = (id: string) => {
    setShowExplanationId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      
      {/* Scenarios Selection Header Grid */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] p-4 text-left space-y-2.5 shadow-xs">
        <span className="text-[10px] font-mono text-gray-400 font-bold block uppercase tracking-wider">
          CHOOSE AI CONVERSATIONAL TUTOR ROLEPLAY SCENARIOS
        </span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              onClick={() => setActiveScenarioId(sc.id)}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col justify-between items-start text-left shrink-0 transition cursor-pointer ${
                activeScenarioId === sc.id
                  ? 'border-[#008855] bg-[#F0F7F4]/45 text-slate-900 font-black'
                  : 'bg-[#FAF9F6] border-gray-250 text-gray-600 hover:bg-gray-100/50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-sm">{sc.emoji}</span>
                <span className="text-[11.5px] font-display">{sc.title.split(' ')[0]}</span>
              </div>
              <span className="text-[9px] text-gray-450 font-normal mt-1 leading-none font-ethiopic">{sc.geezTitle}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main chat interface card */}
      <div className="bg-white rounded-3xl shadow-sm border border-[#E6E4DF] flex flex-col h-[520px] overflow-hidden">
        
        {/* Active Header */}
        <div className="p-4 border-b border-[#E6E4DF] bg-gray-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="h-10 w-10 rounded-full bg-[#008855]/15 flex items-center justify-center border border-[#008855]/20 relative">
              <span className="font-bold text-[#008855] text-sm font-display">{currentScenario.emoji}</span>
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></div>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm font-display flex items-center gap-1.5">
                <span>iLKADER AI Partner</span>
                <span className="text-[10px] bg-[#008855]/10 text-[#008855] px-2 py-0.5 rounded-full font-bold">ACTIVE ROLEPLAY</span>
              </h3>
              <p className="text-[11px] text-gray-400 font-display font-medium font-ethiopic">
                አሁን ያሉት የስልጠና ሁኔታ፦ <strong>{currentScenario.title}</strong>
              </p>
            </div>
          </div>
          
          <button
            onClick={() => {
              setMessages([
                {
                  id: 'welcome',
                  sender: 'ai',
                  text: currentScenario.welcomeEn,
                  explanation: currentScenario.welcomeAm,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
              ]);
              setShowExplanationId('welcome');
            }}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition cursor-pointer"
            title="ውይይት እንደገና ጀምር"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Messages area */}
        <div className="grow overflow-y-auto p-4 space-y-4 bg-[#F9F8F6]/40">
          {messages.map((message) => {
            const isAi = message.sender === 'ai';
            const isShown = showExplanationId === message.id;

            return (
              <div key={message.id} className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}>
                
                {/* Message Bubble wrapper */}
                <div className={`max-w-[85%] rounded-3xl p-4 transition-all text-left ${
                  isAi 
                    ? message.isGrammarError
                      ? 'bg-rose-50 border border-rose-200 text-rose-950 shadow-xs rounded-tl-none'
                      : 'bg-white border border-[#E6E4DF] text-slate-800 shadow-xs rounded-tl-none'
                    : 'bg-[#008855] text-white rounded-tr-none'
                }`}>
                  {/* Grammar correction warning header */}
                  {isAi && message.isGrammarError && (
                    <div className="flex items-center gap-1 text-rose-700 font-bold font-ethiopic text-xs mb-2 bg-rose-100/60 px-2.5 py-1 rounded-xl">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>የተሳሳተ የቃላት አሰላለፍ ተስተካክሏል (SVO Adjusted)</span>
                    </div>
                  )}

                  <p className="text-sm font-medium font-display leading-relaxed whitespace-pre-wrap">
                    {message.text}
                  </p>

                  {/* Sub-widget row for AI Responses */}
                  {isAi && (
                    <div className="mt-3 pt-2.5 border-t border-gray-100 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => toggleExplanation(message.id)}
                        className={`px-3 py-1.5 text-[11px] rounded-xl font-bold flex items-center gap-1.5 cursor-pointer transition select-none ${
                          isShown 
                            ? 'bg-[#008855] text-white shadow-xs' 
                            : 'bg-[#F0F7F4] hover:bg-[#e4f2eb] text-[#008855] border border-[#008855]/10'
                        }`}
                      >
                        <Languages className="h-3.5 w-3.5" />
                        <span className="font-ethiopic font-semibold">ተርጉም (Translate)</span>
                      </button>

                      <button
                        onClick={() => speak(message.text)}
                        className="px-2.5 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-[11px] font-bold flex items-center gap-1 cursor-pointer transition select-none"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span className="font-ethiopic">ድምፅ</span>
                      </button>

                      <span className="text-[10px] text-gray-450 font-mono ml-auto font-medium">
                        {message.timestamp}
                      </span>
                    </div>
                  )}
                </div>

                {/* Expandable Amharic translation container */}
                {isAi && isShown && message.explanation && (
                  <div className="mt-2 w-[85%] bg-[#FFCD00]/10 border border-[#FFCD00]/30 rounded-2xl p-4 text-amber-950 text-xs leading-relaxed font-ethiopic shadow-xs animate-fade-in text-left">
                    <p className="font-bold flex items-center gap-1 mb-1.5 text-[#997B00]">
                      <GraduationCap className="h-4 w-4 shrink-0" />
                      <span>የሰዋስው ማብራሪያ (Grammar Hub)</span>
                    </p>
                    <p className="whitespace-pre-wrap leading-relaxed">{message.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-gray-400 text-xs font-ethiopic pl-2 font-medium">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce delay-100">●</span>
              <span className="animate-bounce delay-200">●</span>
              <span>iLKADER AI በማስተማር ላይ ነው...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Fast Starters to guide early chat */}
        {messages.length === 1 && (
          <div className="px-4 py-3 border-t border-[#E6E4DF] bg-[#FFCD00]/5 text-left">
            <p className="text-[10px] text-gray-400 font-bold font-mono tracking-wider uppercase mb-2 flex items-center gap-1">
              <HelpCircle className="h-3 w-3 text-amber-500" />
              <span>SVO QUICK TESTING STARTERS</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(s.text)}
                  className="px-3 py-1.5 bg-white hover:bg-[#F0F7F4] text-slate-700 hover:text-[#008855] border border-[#E6E4DF] hover:border-[#008855]/30 rounded-xl text-[10.5px] font-bold flex items-center gap-1 transition cursor-pointer select-none"
                >
                  <span>{s.label}</span>
                  <ArrowRight className="h-2.5 w-2.5 text-gray-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Control Input area */}
        <form onSubmit={handleFormSubmit} className="p-3 border-t border-[#E6E4DF] bg-white flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="እዚህ ጋር በእንግሊዝኛ ይጻፉና ባለቤት+ግስ+ተሳቢ (SVO) ቅደም ተከተልን ይከተሉ..."
            className="grow px-4 py-3 bg-gray-50 border-none rounded-2xl text-sm font-display text-gray-800 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#008855]/50"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-4 py-3 bg-[#008855] hover:bg-[#00774a] text-white rounded-2xl font-bold transition flex items-center justify-center gap-1.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none font-display shadow-xs"
          >
            <span>ላክ</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
