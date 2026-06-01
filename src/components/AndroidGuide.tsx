import React, { useState } from 'react';
import { Smartphone, Download, Play, ShieldAlert, CheckCircle2, Copy, Terminal, ExternalLink, AppWindow } from 'lucide-react';

export default function AndroidGuide() {
  const [copiedScript, setCopiedScript] = useState(false);

  const copyBuildScript = () => {
    navigator.clipboard.writeText('npm i -D @capacitor/core @capacitor/cli && npx cap init iLKADER com.ilkader.app && npm run build && npx cap add android && npx cap open android');
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Prime Header Accent Banner */}
      <div className="bg-linear-to-br from-neutral-900 via-emerald-950 to-neutral-800 rounded-3xl p-6 text-white shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
          <div className="bg-ethio-green h-1/3 w-full"></div>
          <div className="bg-ethio-gold h-1/3 w-full"></div>
          <div className="bg-ethio-red h-1/3 w-full"></div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono tracking-widest text-[#FFCD00] font-bold uppercase">
              CROSS-PLATFORM DEPLOYMENT
            </span>
            <h3 className="text-base font-bold font-display tracking-tight text-white font-ethiopic">
              የሞባይል አንድሮይድ እና የሙከራ እትም ማዕከል (Web & Android Center)
            </h3>
            <p className="text-xs text-white/80 font-ethiopic leading-relaxed max-w-xl">
              መተግበሪያችንን በእጅዎ በመያዝ በሚመች መንገድ በስልክዎ ለመጠቀም ወይም ወደ Play Store ለመጫን የተዘጋጀ መመሪያ።
            </p>
          </div>
          <Smartphone className="h-10 w-10 text-[#FFCD00] shrink-0" />
        </div>
      </div>

      {/* Two Layout Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pathway 1: Add to Home Screen (PWA Web-to-App) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E6E4DF] space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-[#F0F7F4] text-[#008855] rounded-xl">
              <AppWindow className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider text-gray-405 uppercase">METHOD A: QUICK INSTALL</h4>
              <p className="text-sm font-bold text-gray-800 font-ethiopic">በቀጥታ በስልክዎ ላይ ይጫኑ (PWA Standard)</p>
            </div>
          </div>

          <p className="text-xs text-gray-600 font-ethiopic leading-relaxed">
            ምንም ተጨማሪ ፋይል ማውረድ ሳይኖርብዎት መተግበሪያውን ልክ እንደ እውነተኛ የሞባይል አፕሊኬሽን በስልክዎ የመነሻ ገጽ (Home Screen) ላይ መጫን ይችላሉ።
          </p>

          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#E6E4DF] space-y-3 Ready and highly robust">
            <div className="flex gap-2.5 items-start text-xs">
              <span className="w-5 h-5 bg-[#008855] text-white rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0">1</span>
              <p className="text-gray-700 font-ethiopic">
                በሞባይልዎ በ <strong>Google Chrome</strong> ወይም <strong>Safari</strong> አማካኝነት ይህንን መተግበሪያ ይክፈቱ።
              </p>
            </div>
            <div className="flex gap-2.5 items-start text-xs">
              <span className="w-5 h-5 bg-[#008855] text-white rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0">2</span>
              <p className="text-gray-700 font-ethiopic">
                የማውጫ ቁልፉን <strong>(Menu / Settings)</strong> በመጫን <strong>"Add to Home Screen"</strong> የሚለውን ይምረጡ።
              </p>
            </div>
            <div className="flex gap-2.5 items-start text-xs">
              <span className="w-5 h-5 bg-[#008855] text-white rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0">3</span>
              <p className="text-gray-700 font-ethiopic">
                አፕሊኬሽኑ በስልክዎ ላይ በራሱ ይጫናል፤ ከቀጥታ ኢንተርኔት ፍጥነት ጋር ተደራሽ ይሆናል።
              </p>
            </div>
          </div>

          <div className="p-3 bg-[#F0F7F4] rounded-2xl border border-[#008855]/10 flex gap-2">
            <span className="text-base">⚡</span>
            <p className="text-[11px] text-[#008855] font-semibold leading-normal font-ethiopic">
              ፈጣን ጭነት፡ ሁሉንም ጥያቄዎችና የAI ሰርቨሩን በአንድ ላይ ያነቃቃል።
            </p>
          </div>
        </div>

        {/* Pathway 2: Compile to Native APK / App Store */}
        <div className="bg-white rounded-3xl p-6 border border-[#E6E4DF] space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-[#FFCD00]/10 text-[#997B00] rounded-xl">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider text-gray-405 uppercase">METHOD B: NATIVE COMPILATION</h4>
              <p className="text-sm font-bold text-gray-800 font-ethiopic">ወደ APK መለወጫ እና Play Store (App Store)</p>
            </div>
          </div>

          <p className="text-xs text-gray-600 font-ethiopic leading-relaxed">
            ይህንን የReact + Vite + Tailwind ኮድ በመጠቀም በቀላሉ ወደ አንድሮይድ `.apk` ወይም iOS `.ipa` ፋይል ለመለወጥ የሚከተለውን ኮማንድ ይጠቀሙ።
          </p>

          {/* Code box */}
          <div className="relative">
            <button
              onClick={copyBuildScript}
              className="absolute right-2.5 top-2.5 p-1.5 bg-gray-800 hover:bg-gray-750 text-white rounded-lg transition"
              title="Copy commands"
            >
              {copiedScript ? <span className="text-[10px] font-sans">Copied!</span> : <Copy className="h-3.5 w-3.5" />}
            </button>
            <pre className="text-[10px] font-mono bg-neutral-900 text-teal-400 p-4 pt-8 rounded-2xl overflow-x-auto leading-relaxed border border-neutral-800">
              {`# Install Capacitor helper\n`}
              {`npm i -D @capacitor/core @capacitor/cli\n\n`}
              {`# Configure native values\n`}
              {`npx cap init iLKADER com.ilkader.app\n\n`}
              {`# Sync static build output\n`}
              {`npm run build && npx cap add android`}
            </pre>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex gap-2 text-amber-900 text-xs font-bold font-ethiopic">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
              <span>የ Google Play Store መስፈርት</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed font-ethiopic">
              ወደ Play Store ከመጫንዎ በፊት በ <code>capacitor-config.json</code> ውስጥ የሚገኘውን Bundle ID (የመተግበሪያ መለያ) ማረጋገጥዎን ያስታውሱ።
            </p>
          </div>
        </div>

      </div>

      {/* Visual Simulated Mock App store badges */}
      <div className="bg-gray-50/50 rounded-3xl p-6 border border-[#E6E4DF] text-center space-y-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">AUTHORIZED PLATFORMS / የትርጉም መደብ</h4>
        <div className="flex flex-wrap gap-4 justify-center items-center">
          
          {/* Apple App Store Badge */}
          <div className="bg-black text-white px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-neutral-800 cursor-not-allowed opacity-75">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.1 11.23c.015 2.1 1.832 2.8 1.85 2.81-.015.05-.29.985-.956 1.956-.574.836-1.17 1.67-2.112 1.685-.928.016-1.228-.548-2.29-.548-1.06 0-1.393.532-2.274.564-.863.033-1.545-.77-2.122-1.6-.174-.252-1.137-3.95-1.137-3.95c-.47-.852-.777-1.7-.777-2.583 0-1.46.758-2.228 1.623-2.228.847 0 1.25.432 1.883.432.633 0 .913-.432 1.813-.432.9 0 1.35.415 1.763.996.346.498.482 1.046.482 1.046s-.813.43-.813 1.966zM15.42 7.72c-.052 1.045-.963 1.896-1.928 1.77-.1-.9 1.03-1.97 1.928-1.77z"/>
            </svg>
            <div className="text-left font-sans">
              <p className="text-[8px] uppercase tracking-wide text-neutral-400">Soon on the</p>
              <p className="text-xs font-bold leading-none">Apple App Store</p>
            </div>
          </div>

          {/* Google Play Store Badge */}
          <div className="bg-black text-white px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-neutral-800 cursor-not-allowed opacity-75">
            <Play className="h-5 w-5 text-green-400 fill-green-400" />
            <div className="text-left font-sans">
              <p className="text-[8px] uppercase tracking-wide text-neutral-400">Request access on</p>
              <p className="text-xs font-bold leading-none">Google Play Store</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
