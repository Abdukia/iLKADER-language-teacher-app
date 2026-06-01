import React from 'react';
import { BookOpen, HelpCircle, ArrowRight, CheckCircle, Info, Sparkles } from 'lucide-react';

export default function GrammarCheatSheet() {
  const rules = [
    {
      title: '기본 ዓረፍተ-ነገር (Simple Sentence)',
      amharicOrder: 'Subject + Object + Verb (SOV)',
      englishOrder: 'Subject + Verb + Object (SVO)',
      amharicExample: 'እኔ ኳስ እወዳለሁ። (Ene qas ewedallehu.)',
      englishExample: 'I like a ball.',
      explanation: 'አማርኛ ላይ ግሱ "እወዳለሁ" ሁልጊዜ መጨረሻ ይቀመጣል፤ እንግሊዝኛ ላይ ግን ድርጊቱ "like" መሃል ላይ ይገባል። (In Amharic, the verb "ewedallehu" goes to the very end. In English, "like" resides in the middle.)'
    },
    {
      title: 'ረዳት ግሶች (To Be Verbs)',
      amharicOrder: 'Subject + Object + Helping-Verb (SOV)',
      englishOrder: 'Subject + Helping-Verb + Object (SVO)',
      amharicExample: 'እሷ ሐኪም ናት። (Eswa hakim nat.)',
      englishExample: 'She is a doctor.',
      explanation: 'በአማርኛ "ናት" የሚለው ረዳት ግስ መጨረሻ ላይ ነው፤ በእንግሊዝኛ ግን "is" ከባለቤቱ "She" ቀጥሎ መሃል ላይ ይመጣል። (The state-of-being verb "nat" is final in Amharic, while "is" follows the subject immediately in English.)'
    },
    {
      title: 'ጥያቄዎች (Questions)',
      amharicOrder: 'Subject + Question-Word + Verb?',
      englishOrder: 'Question-Word + Helping-Verb + Subject + Verb?',
      amharicExample: 'አንተ የት ነው የምትኖረው? (Ante yet new yemitinorew?)',
      englishExample: 'Where do you live?',
      explanation: 'በእንግሊዝኛ ጥያቄው በጠያቂ ቃል "Where" እና ረዳት "do" ይጀምራል፤ በአማርኛ ግን ጠያቂው ቃል "የት" መሃል ላይ ይገባል። (In English, the wh-question word starts the sentence, whereas in Amharic "yet" lies inside the core of the sentence.)'
    },
    {
      title: 'አሉታዊ ዓረፍተ-ነገር (Negative Sentence)',
      amharicOrder: 'Subject + Prefix-Negation + Verb (SOV)',
      englishOrder: 'Subject + do/does not + Verb + Object (SVO)',
      amharicExample: 'እሱ ምግብ አይበላም። (Esu migib ayibelam.)',
      englishExample: 'He does not eat food.',
      explanation: 'በአማርኛ አሉታዊ አገላለጽ በግሱ መጀመሪያ ላይ "አይ-" የሚል ቅጥያ በመጨመር ይፈጠራል፤ በእንግሊዝኛ ግን "does not" የሚል ቃል መሃል ላይ ይቀመጣል። (Amharic uses verb prefixation "ayi-", whereas English utilizes the auxiliary verb group "does not" in front of the main verb.)'
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Header card with traditional styling */}
      <div className="bg-linear-to-br from-emerald-950 via-teal-950 to-neutral-800 rounded-3xl p-6 text-white shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
          <div className="bg-ethio-green h-1/3 w-full"></div>
          <div className="bg-ethio-gold h-1/3 w-full"></div>
          <div className="bg-ethio-red h-1/3 w-full"></div>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono tracking-widest text-[#FFCD00] font-bold uppercase">
              Bilingual Quick Reference Guide
            </span>
            <h3 className="text-base font-bold font-display tracking-tight text-white font-ethiopic">
              የፈጣን ሰዋስው መተግበሪያ ማስታወሻ (Grammar Cheat Sheet)
            </h3>
            <p className="text-xs text-white/80 font-ethiopic leading-relaxed max-w-xl">
              የአማርኛ እና የእንግሊዝኛ ዓረፍተ-ነገር አወቃቀር ልዩነቶችን በጨረፍታ በማየት ትክክለኛውን ሰዋስው ይገንዘቡ።
            </p>
          </div>
          <div className="h-10 w-10 bg-teal-800/40 rounded-2xl border border-teal-500/20 flex items-center justify-center text-lg shadow-xs">
            🎓
          </div>
        </div>
      </div>

      {/* Main Reference Table & cards */}
      <div className="bg-white rounded-3xl border border-[#E6E4DF] overflow-hidden shadow-xs">
        <div className="p-5 border-b border-[#E6E4DF] bg-linear-to-r from-[#FAF9F6] to-white">
          <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-gray-800">
            SOV vs SVO STRUCTURE COMPARISON TABLE
          </h4>
          <p className="text-[10px] text-gray-400 font-mono mt-0.5">ALWAYS KEEP THIS VERB POSITION DIFFERENCE IN MIND</p>
        </div>

        <div className="divide-y divide-[#E6E4DF]">
          {rules.map((rule, idx) => (
            <div key={idx} className="p-6 hover:bg-[#FAF9F6]/25 transition duration-150 space-y-4">
              
              {/* Rule Title and Order Headers */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                <span className="text-xs font-black text-gray-800 font-display flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-lg bg-[#008855]/10 text-[#008855] text-[10px] font-mono flex items-center justify-center border border-[#008855]/20">
                    {idx + 1}
                  </span>
                  <span>{rule.title}</span>
                </span>
                
                <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold">
                  <span className="bg-[#FFCD00]/10 text-amber-900 border border-[#FFCD00]/25 px-2.5 py-1 rounded-full">
                    Amharic: {rule.amharicOrder}
                  </span>
                  <span className="bg-[#F0F7F4] text-[#008855] border border-[#008855]/25 px-2.5 py-1 rounded-full">
                    English: {rule.englishOrder}
                  </span>
                </div>
              </div>

              {/* Parallel Side-by-Side Example Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Amharic example box */}
                <div className="p-3.5 bg-amber-50/15 border border-amber-200/40 rounded-2xl space-y-1">
                  <span className="text-[8.5px] font-mono text-amber-700 tracking-wider font-bold block uppercase">
                    AMHARIC EXAMPLE (SOV STRUCTURE)
                  </span>
                  <p className="text-xs font-bold text-amber-950 font-ethiopic">
                    {rule.amharicExample}
                  </p>
                </div>

                {/* English example box */}
                <div className="p-3.5 bg-[#F0F7F4]/20 border border-[#008855]/15 rounded-2xl space-y-1">
                  <span className="text-[8.5px] font-mono text-[#008855] tracking-wider font-bold block uppercase">
                    ENGLISH EXAMPLE (SVO STRUCTURE)
                  </span>
                  <p className="text-xs font-bold text-[#008855] font-display">
                    {rule.englishExample}
                  </p>
                </div>

              </div>

              {/* Bottom Pedagogy Explanation */}
              <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#E6E4DF] flex gap-2.5 items-start">
                <Info className="h-4.5 w-4.5 text-gray-400 shrink-0 mt-0.5" />
                <p className="text-[11.5px] text-gray-600 font-ethiopic leading-relaxed">
                  {rule.explanation}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Visual tip corner */}
      <div className="bg-[#F0F7F4] rounded-3xl p-5 border border-[#008855]/10 flex gap-3.5 items-start text-left">
        <Sparkles className="h-5 w-5 text-[#008855] shrink-0 mt-0.5" />
        <div>
          <h5 className="text-xs font-bold text-gray-800 font-display">Aesthetic Learning Tip (ስኬታማ የመማር ዘዴ)</h5>
          <p className="text-xs text-gray-650 leading-relaxed font-ethiopic mt-1">
            እስካሁን ያጠናነውን ሰዋስው በቀላሉ ለማስታወስ የዓረፍተ ነገሩን <strong>ባለቤት</strong> እና <strong>ግስ</strong> ቦታዎችን ብቻ አብረን ማስተዋል በቂ ነው። መተግበሪያውን በእለት ተእለት የስልጠና ጨዋታዎች እየተጠቀሙ ሲለማመዱ የቃላት አደራደሩ በራሱ በቀላሉ ይለመዳል።
          </p>
        </div>
      </div>

    </div>
  );
}
