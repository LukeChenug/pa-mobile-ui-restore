import React from 'react';

// Assets from Local
import imgImage6346921 from '../assets/images/image6346921.png';
import imgEllipse24087 from '../assets/images/ellipse24087.svg';
import imgEllipse24086 from '../assets/images/ellipse24086.svg';
import iconMeeting from '../assets/images/Icon_meeting_60px.svg';
import iconAI from '../assets/images/Icon_ai_14px.svg';
import iconClose from '../assets/images/Icon_close_36px.svg';

export default function ScheduleDetailCard() {
  return (
    <div className="relative w-full h-[874px] overflow-hidden bg-black" data-name="聚焦" data-node-id="7784:2501">
      {/* Background/Container adjustment: The design seems to assume a certain viewport. 
          The provided code has absolute positioning. 
          I will keep the structure but ensure it fits in our 402px container. 
          The design elements have 'left-1/2 translate-x-[-50%]' which is good for centering.
          However, the 'top' values are quite large (e.g. 333px). 
          I need to check if the design assumes a full desktop screen or the mobile frame.
          Node 7784:2501 is the root.
      */}
      
      {/* Main Content Area */}
      {/* The original design had a black bg, but our app uses a light theme generally. 
          However, the Figma code said className="bg-black". 
          Let's look at the screenshot context. "早间准备" text is #101010 (dark).
          So the background should probably be light. 
          The root div in Figma code had 'bg-black'. 
          Wait, the provided code says: <div className="bg-black relative size-full" ...>
          But the content inside has <div ... className="... bg-[rgba(255,255,255,0.9)] ...">
          Let's trust the generated code for now, but I might need to change bg-black to transparent or match the app.
          Actually, looking at the text colors (text-[#2b2d28]), a black background would make them invisible.
          I suspect 'bg-black' in the generated code might be a default or from a frame fill.
          The user's previous pages are light.
          I will stick to the light gray background from App.tsx (#F1F1F1) for the container, 
          and let the absolute elements sit on top.
      */}

      {/* Card Container */}
      {/* The main white card */}
      <div className="absolute backdrop-blur-[3.5px] backdrop-filter bg-[rgba(255,255,255,0.9)] border border-solid border-white h-[533.191px] left-1/2 rounded-[2.5rem] bottom-[10px] translate-x-[-50%] w-[386.586px]" data-node-id="7784:2730">
          {/* Card Header: Close Icon + Edit */}
          <div className="absolute top-[20px] -left-[1px] w-[calc(100%+2px)] px-[24px] flex justify-between items-center z-20">
             {/* Close/Back Icon */}
             <div className="size-[36px] cursor-pointer" data-node-id="7784:2732">
                <img alt="Close" className="size-full" src={iconClose} />
             </div>
             {/* Edit Text */}
             <p className="font-bold leading-[1.5] text-[16px] text-secondary cursor-pointer" data-node-id="7784:2736">
                编辑
             </p>
          </div>
      </div>


      
      {/* Title and Time Section */}
      {/* Adjusted tops by approx -194px to match the card shift */}
      <div className="absolute w-[386.586px] left-1/2 -translate-x-1/2 flex flex-col items-center top-[407px] z-10" data-node-id="7784:2737">
          {/* Icon/Decoration */}
             <div className="relative mb-2 size-[60px]" data-node-id="7784:2740">
              <img alt="Meeting Icon" className="size-full" src={iconMeeting} />
          </div>

          {/* Title */}
          <p className="font-bold leading-[1.4] text-primary text-[20px] text-center mb-2">{`早间准备 & 飞书消息处理`}</p>
          
          {/* Time */}
           <p className="font-normal leading-[24px] text-[14px] text-primary text-center mb-6">
              2025-11-13 9:30-10:15
          </p>
      </div>

      {/* Inner Card (Yellow Content) */}
      {/* Original Top: 554.06px. Shifted: 554 - 144 = 410px */}
      <div className="absolute contents left-1/2 top-[551px] translate-x-[-50%]" data-node-id="7784:2753">
        <div className="absolute bg-[rgba(153,123,27,0.02)] border-[1.017px] border-[rgba(0,0,0,0.05)] border-solid h-[293.16px] left-1/2 overflow-hidden rounded-[30px] top-[551px] translate-x-[-50%] w-[354.062px]" data-name="实时翻译" data-node-id="7784:2754">
          
          {/* Gradient Layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-[#DAD6BE] z-0 pointer-events-none"></div>

          {/* Background Ellipses/Shapes */}
          <div className="absolute flex h-[576.812px] items-center justify-center left-[15.89px] top-[-731.18px] w-[506.835px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[336.249deg]">
              <div className="h-[479.339px] relative w-[342.81px]">
                <div className="absolute inset-[-30.37%_-42.47%]">
                  <img alt="" className="size-full opacity-30" src={imgEllipse24087} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[530.442px] items-center justify-center left-[13.61px] top-[140.69px] w-[485.819px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[0.73deg]">
              <div className="h-[524.381px] relative w-[479.178px]">
                  <img alt="" className="size-full opacity-30" src={imgEllipse24086} />
              </div>
            </div>
          </div>
          
          {/* Header Image? "image 6346921" - Looks like a texture or subtle overlay */}
          <div className="absolute h-[293.208px] left-[calc(50%+27.59px)] mix-blend-lighten opacity-10 top-[-497.18px] translate-x-[-50%] w-[393.32px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
               <img alt="" className="absolute h-[100.61%] left-0 max-w-none top-[-0.48%] w-full" src={imgImage6346921} />
            </div>
          </div>

          {/* Content Text */}
          <div className="absolute font-bold leading-[1.4] left-[24px] text-primary text-[16px] top-[42px] w-[306px]" data-node-id="7784:2758">
            <p className="mb-0">黄金时间精力最宝贵</p>
            <p>快速过一遍重点就开始干活！</p>
          </div>

          {/* List Item 1 */}
          <div className="absolute font-normal leading-[1.5] left-[24px] opacity-80 text-primary top-[106px] w-[316px]" data-node-id="7784:2759">
            <div className="flex gap-1 mb-1">
               <span className="font-bold text-[12px] min-w-[14px]">1.</span>
               <span className="font-bold text-[12px]">建立「启动仪式」</span>
            </div>
            <p className="text-[12px] pl-[18px]">惯例倒杯咖啡，把状态拉满，利用这 45 分钟扫清障碍，为随后进入深度工作 (Deep Work) 做好跑道清理。</p>
          </div>

           {/* List Item 2 */}
          <div className="absolute font-normal leading-[1.5] left-[24px] opacity-80 text-primary top-[190px] w-[316px]" data-node-id="7784:2760">
             <div className="flex gap-1 mb-1">
               <span className="font-bold text-[12px] min-w-[14px]">2.</span>
               <span className="font-bold text-[12px]">设定「止损点」</span>
            </div>
            <p className="text-[12px] pl-[18px]">既然预设了 10:15 结束，就严格执行。遇到需要查资料或长篇大论才能回复的消息，建议先标记未读或发个“稍后回”，把上午的大块时间留给攻克难题。</p>
          </div>

          {/* AI Suggestion Tag */}
          <div className="absolute flex gap-[6px] items-center left-[20px] top-[20px]" data-node-id="7784:2761">
             {/* AI Icon */}
             <div className="relative size-[14px]">
                <img alt="AI" className="size-full" src={iconAI} />
             </div>
            <p className="font-normal leading-[1.4] text-gold text-[12px]">
              AI建议
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
