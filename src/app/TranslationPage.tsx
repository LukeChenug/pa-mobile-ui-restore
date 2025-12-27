import React from 'react';
import iconFlip from '../assets/icon-flip-fill.svg';
import iconSwap from '../assets/icon-swap.svg';
import iconHistory from '../assets/icon-history.svg';
import iconMicSpeaker from '../assets/icon-mic-speaker.svg';
import iconMicPlay from '../assets/icon-mic-play.svg';
import iconMicClose from '../assets/icon-mic-close.svg';
import statusBarIcons from '../assets/status-bar-icons.svg';
import avatarYou from '../assets/avatar-you.png';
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