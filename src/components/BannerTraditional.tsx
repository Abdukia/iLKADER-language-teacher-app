import React from 'react';

export default function BannerTraditional() {
  return (
    <div className="relative overflow-hidden bg-white border-b border-gray-100 tibeb-border-top">
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Custom generated ethnic brand visual logo */}
            <div className="h-12 w-12 shrink-0 bg-gray-50 border border-gray-150 rounded-xl overflow-hidden shadow-xs flex items-center justify-center">
              <img 
                src="/src/assets/images/ilkader_brand_1780311954104.png" 
                alt="iLKADER Brand Logo" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold font-display text-gray-900 tracking-tight">
                  iLKADER <span className="text-ethio-green font-ethiopic font-semibold">ኢልቃድር</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider font-semibold rounded bg-amber-50 text-amber-700 border border-amber-200">
                  AI - Tutor
                </span>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 font-ethiopic">
                ለኢትዮጵያ አማርኛ ተናጋሪዎች የተዘጋጀ ዘመናዊ የእንግሊዝኛ ቋንቋ መማሪይ አፕሊኬሽን
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-mono text-gray-400">CURRENT REGION</p>
              <p className="text-xs font-semibold text-gray-700 font-ethiopic">ኢትዮጵያ (Ethiopia)</p>
            </div>
            <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-medium border border-emerald-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              <span className="font-ethiopic">ረዳት አስተማሪ ከእርስዎ ጋር ነው</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
