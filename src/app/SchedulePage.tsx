import React from 'react';

// Mock assets (reused from TranslationPage)
const statusBarIcons = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Crect x='16' y='6' width='6' height='12' rx='2' ry='2' /%3E%3Cpath d='M2 18h3v-6H2v6zm4 0h3v-9H6v9zm4 0h3v-12h-3v12zm4 0h3v-4h-3v4z'/%3E%3C/svg%3E";
const avatarYou = "https://ui-avatars.com/api/?name=You&background=random";

const scheduleData = [
  {
    id: 1,
    time: "09:00",
    title: "晨间会议",
    duration: "1h",
    tags: ["工作", "团队"],
    color: "bg-[#E1DCB3]",
  },
  {
    id: 2,
    time: "10:30",
    title: "设计评审 - 移动端",
    duration: "1.5h",
    tags: ["设计", "重要"],
    color: "bg-[#2B2D28]",
    textColor: "text-white",
  },
  {
    id: 3,
    time: "12:30",
    title: "午餐 - 必胜客",
    duration: "1h",
    tags: ["个人"],
    color: "bg-white",
  },
  {
    id: 4,
    time: "14:00",
    title: "项目进度汇报",
    duration: "45m",
    tags: ["会议"],
    color: "bg-[#E1DCB3]",
  },
  {
    id: 5,
    time: "16:00",
    title: "代码审查",
    duration: "2h",
    tags: ["开发"],
    color: "bg-white",
  },
];

export default function SchedulePage() {
  return (
    <div className="relative w-full max-w-[402px] mx-auto h-[874px] overflow-hidden bg-[#F1F1F1] font-sans shadow-2xl flex flex-col">
      
      {/* Dynamic Island Area Background Gradient (Subtle) */}
      <div 
        className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[80px] opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, #E1DCB3 0%, rgba(241, 241, 241, 0) 70%)" }} 
      />

      {/* Status Bar */}
      <div className="absolute top-0 w-full flex justify-between items-center px-[37px] py-[22px] z-50">
        <div className="text-[#2B2D28] font-semibold text-[17px] leading-[22px] tracking-tight">9:41</div>
        <div className="w-[77px] h-[13px]">
          <img src={statusBarIcons} alt="Status Bar Icons" className="w-full h-full object-contain invert-[.2]" />
        </div>
      </div>

      {/* Header */}
      <div className="pt-[60px] px-8 pb-6 flex justify-between items-end z-10">
        <div>
          <h2 className="text-[#2B2D28] text-opacity-60 text-sm font-medium uppercase tracking-wider mb-1">
            Wednesday
          </h2>
          <h1 className="text-[#2B2D28] text-3xl font-bold font-montserrat">
            Dec 31
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/50 shadow-sm">
           <img src={avatarYou} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Calendar Strip (Simplified) */}
      <div className="px-6 pb-6 overflow-x-auto no-scrollbar z-10">
        <div className="flex gap-3">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
            <div 
              key={day} 
              className={`flex flex-col items-center justify-center w-[52px] h-[70px] rounded-[18px] shrink-0 transition-all cursor-pointer ${
                i === 2 // Wednesday
                  ? 'bg-[#2B2D28] text-white shadow-lg scale-105' 
                  : 'bg-white text-[#2B2D28] hover:bg-gray-50'
              }`}
            >
              <span className="text-xs font-medium opacity-60 mb-1">{day}</span>
              <span className="text-lg font-bold">{29 + i}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="flex-1 px-6 overflow-y-auto pb-10 z-10 space-y-4">
        <h3 className="text-[#2B2D28] text-lg font-bold mb-4 px-2">Timeline</h3>
        
        {scheduleData.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            {/* Time Column */}
            <div className="flex flex-col items-center pt-2 w-12 shrink-0">
              <span className="text-[#2B2D28] font-medium text-sm">{item.time}</span>
              <div className="w-[1px] h-full bg-gray-300 mt-2 group-last:hidden" />
            </div>

            {/* Event Card */}
            <div className={`flex-1 p-4 rounded-[24px] ${item.color} ${item.textColor || 'text-[#2B2D28]'} shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold uppercase opacity-60 tracking-wider">
                  {item.duration}
                </span>
                <div className="flex gap-1">
                  {item.tags.map(tag => (
                     <span key={tag} className="px-2 py-0.5 rounded-full bg-black/5 text-[10px] font-medium">
                       {tag}
                     </span>
                  ))}
                </div>
              </div>
              <h4 className="text-lg font-bold leading-tight mb-1">
                {item.title}
              </h4>
              <p className="text-sm opacity-60">
                {item.id === 2 ? 'Room 302 • Team A' : 'Online'}
              </p>
            </div>
          </div>
        ))}
        
        <div className="h-10" /> {/* Bottom spacer */}
      </div>

      {/* Floating Add Button */}
      <div className="absolute bottom-8 right-6 w-14 h-14 bg-[#2B2D28] rounded-full shadow-xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform z-20 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[157px] h-[5px] bg-black rounded-full opacity-100 z-30" />
    </div>
  );
}

