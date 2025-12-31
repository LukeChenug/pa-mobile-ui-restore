import React from 'react';
import ScheduleDetailCard from './app/ScheduleDetailCard';

export default function App() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-preview-bg p-4">
      {/* Container simulating mobile device */}
      <div className="relative w-[402px] h-[874px] bg-white shadow-2xl rounded-[40px] overflow-hidden">
        <ScheduleDetailCard />
        
        {/* Status Bar (Keep if needed, though FocusPage might have its own or rely on simple layout) */}
        {/* The design didn't explicitly include the status bar in the code snippet but usually mobile apps have one.
            I will add a simple placeholder status bar on top if FocusPage doesn't cover it.
            FocusPage has a top padding/margin implementation.
        */}
         <div className="absolute top-0 w-full flex justify-between items-center px-[37px] py-[22px] pointer-events-none z-50">
            <div className="text-white font-semibold text-[17px]">9:41</div>
            <div className="flex gap-1">
               {/* Simple status icons */}
               <div className="w-4 h-3 bg-white rounded-sm"></div>
               <div className="w-4 h-3 bg-white rounded-sm"></div>
               <div className="w-6 h-3 bg-white rounded-sm"></div>
            </div>
        </div>
        
      </div>
    </div>
  );
}
