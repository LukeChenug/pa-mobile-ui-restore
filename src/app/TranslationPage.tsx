import React from 'react';
// Mock assets
const iconFlip = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z'/%3E%3C/svg%3E";
const iconSwap = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z'/%3E%3C/svg%3E";
const iconHistory = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z'/%3E%3C/svg%3E";
const iconMicSpeaker = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z'/%3E%3C/svg%3E";
const iconMicPlay = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cpath d='M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z'/%3E%3Cpath d='M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z'/%3E%3C/svg%3E";
const iconMicClose = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E";
const statusBarIcons = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Crect x='16' y='6' width='6' height='12' rx='2' ry='2' /%3E%3Cpath d='M2 18h3v-6H2v6zm4 0h3v-9H6v9zm4 0h3v-12h-3v12zm4 0h3v-4h-3v4z'/%3E%3C/svg%3E";
const avatarYou = "https://ui-avatars.com/api/?name=You&background=random";

import AudioWaveBackground from '../components/AudioWave';

export default function TranslationPage() {
  return (
    <div className="relative w-full max-w-[402px] mx-auto h-[874px] overflow-hidden bg-gradient-to-br from-[#FCFCFC] via-[#F1F1F1] to-[#F1F1F1] font-sans shadow-2xl">
      
      {/* Background Audio Wave (Now Integrated) */}
      <AudioWaveBackground />

      {/* Dynamic Island Area Background Gradient */}
      <div 
        className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[382px] h-[300px] rounded-[20px] border-b border-[rgba(0,0,0,0.05)] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(201.57deg, #56533A 0%, #E1DCB3 127.02%)" }} 
      />

      {/* Status Bar */}
      <div className="absolute top-0 w-full flex justify-between items-center px-[37px] py-[22px] z-20">
        <div className="text-white font-semibold text-[17px] leading-[22px] tracking-tight">9:41</div>
        <div className="w-[77px] h-[13px]">
          <img src={statusBarIcons} alt="Status Bar Icons" className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative flex flex-col w-full h-full pt-[50px] z-10">
        
        {/* Top Section - Inverted Text Area */}
        <div className="relative w-full h-[240px] flex justify-center items-center shrink-0">
          <p className="font-bold text-[28px] leading-[1.2] text-white opacity-20 rotate-180 transform font-montserrat tracking-wide">
            English
          </p>
        </div>

        {/* Card Section */}
        <div className="relative w-full flex flex-col items-center">
          
          {/* Main Card Background */}
          <div className="absolute top-[160px] w-[382px] h-[150px] bg-white/50 rounded-[20px] border border-black/5 backdrop-blur-sm -z-10" />

          {/* Language Switcher & Controls */}
          <div className="w-full flex flex-col items-center z-10">
            
            {/* Language Selector Row */}
            <div className="flex justify-center items-center py-4 gap-6 w-full">
              {/* Chinese */}
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="text-[#2B2D28] text-sm font-normal">中文</span>
                <img src={iconFlip} alt="Switch" className="w-3 h-3 rotate-90 opacity-60" />
              </div>

              {/* Swap Button */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-transparent hover:bg-black/5 transition-colors cursor-pointer">
                 <img src={iconSwap} alt="Swap Languages" className="w-4 h-4 rotate-90 opacity-80" />
              </div>

              {/* English */}
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="text-[#2B2D28] text-sm font-normal">英语</span>
                <img src={iconFlip} alt="Switch" className="w-3 h-3 rotate-90 opacity-60" />
              </div>
            </div>

            {/* User & History Row */}
            <div className="w-full px-8 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/50 shadow-sm">
                  <img src={avatarYou} alt="You" className="w-full h-full object-cover" />
                </div>
                <span className="text-[#2B2D28] text-sm font-medium">你自己</span>
              </div>
              
              <div className="flex items-center gap-1 cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                <img src={iconHistory} alt="History" className="w-5 h-5" />
                <span className="text-[#2B2D28] text-sm font-normal">对话记录</span>
              </div>
            </div>

            {/* Input Placeholder Area */}
            <div className="w-full h-[248px] flex justify-center items-center relative">
               <p className="font-bold text-[24px] leading-[1.4] text-[#2B2D28] opacity-20 font-montserrat">
                中文
              </p>
            </div>

             {/* Bottom Controls */}
             <div className="w-full flex flex-col items-center gap-5 pb-10">
                <p className="text-[#2B2D28] text-xs opacity-50 font-normal">点击开始传译</p>
                
                {/* Control Bar */}
                <div className="flex items-center gap-5 p-1 bg-white/50 backdrop-blur-md border border-[#F7FCF5] rounded-full shadow-sm">
                  
                  {/* Left Button (Speaker?) */}
                  <button className="w-[60px] h-[60px] rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-md transition-shadow active:scale-95">
                    <img src={iconMicSpeaker} alt="Speaker" className="w-7 h-7" />
                  </button>

                  {/* Center Button (Play/Mic) */}
                  <button className="w-[60px] h-[60px] rounded-full bg-[#2B2D28] flex items-center justify-center shadow-md hover:shadow-lg transition-shadow active:scale-95 text-white">
                    <img src={iconMicPlay} alt="Mic" className="w-6 h-6" />
                  </button>

                  {/* Right Button (Close) */}
                  <button className="w-[60px] h-[60px] rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-md transition-shadow active:scale-95">
                    <img src={iconMicClose} alt="Close" className="w-7 h-7" />
                  </button>

                </div>
             </div>

          </div>
        </div>

      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[157px] h-[5px] bg-black rounded-full opacity-100 z-30" />
    </div>
  );
}