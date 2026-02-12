import React from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus, MapPin, Users, Wrench, Lock } from 'lucide-react';
import { TIMELINE_ROOMS, TIMELINE_EVENTS } from '../constants';

const Timeline: React.FC = () => {
  const getBadgeColor = (colorClass: string) => {
    switch (colorClass) {
      case 'primary': return 'bg-primary/10 border-primary text-primary-dark';
      case 'blue': return 'bg-blue-100 border-blue-500 text-blue-800';
      case 'purple': return 'bg-purple-100 border-purple-500 text-purple-800';
      case 'amber': return 'bg-amber-100 border-amber-500 text-amber-800';
      default: return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  const getSubTextColor = (colorClass: string) => {
     switch (colorClass) {
      case 'primary': return 'text-primary/80';
      case 'blue': return 'text-blue-600';
      case 'purple': return 'text-purple-600';
      case 'amber': return 'text-amber-600';
      default: return 'text-gray-600';
    }
  };

  // Group rooms by center
  const sypRooms = TIMELINE_ROOMS.filter(r => r.center === 'SYP');
  const pacificRooms = TIMELINE_ROOMS.filter(r => r.center === 'Pacific');

  return (
    <div className="flex flex-col p-4 md:p-6 overflow-hidden max-w-[1920px] mx-auto w-full h-[calc(100vh-80px)]">
      {/* Header Controls */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        {/* Left: Date & Center Filter */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center bg-white rounded-lg shadow-sm border border-neutral-border p-1">
            <button className="p-2 hover:bg-neutral-surface rounded-md text-slate-500 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-4 border-x border-neutral-border">
              <Calendar className="text-primary w-5 h-5" />
              <span className="font-semibold text-slate-700 whitespace-nowrap">今天, 10月 24日</span>
            </div>
            <button className="p-2 hover:bg-neutral-surface rounded-md text-slate-500 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex bg-neutral-surface p-1 rounded-lg">
            <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-white text-primary shadow-sm transition-all">所有中心</button>
            <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 hover:text-slate-700 transition-all">SYP</button>
            <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 hover:text-slate-700 transition-all">Pacific</button>
          </div>
        </div>
        
        {/* Right: Legend & Actions */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 hidden lg:flex">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-primary"></span>
              <span>內部</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span>小組活動</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span>
              <span>私人</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span>維修</span>
            </div>
          </div>
          <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg shadow-md shadow-primary/20 flex items-center gap-2 font-medium transition-all active:scale-95">
            <Plus className="w-4 h-4" />
            新增預約
          </button>
        </div>
      </header>

      {/* Timeline Container */}
      <div className="bg-white rounded-xl shadow-lg border border-neutral-border flex-1 flex flex-col overflow-hidden relative">
        {/* Timeline Header (Time Scale) */}
        <div className="flex border-b border-neutral-border bg-neutral-surface/50 backdrop-blur-sm z-20">
          {/* Empty corner for sticky col */}
          <div className="w-48 md:w-64 flex-shrink-0 sticky left-0 z-30 bg-white border-r border-neutral-border p-4 font-bold text-slate-700 text-sm flex items-center">
            房間列表
          </div>
          {/* Time Markers */}
          <div className="flex-1 overflow-hidden">
            <div className="flex min-w-[1000px] h-12 text-xs text-slate-400 font-medium">
              {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map((time, i) => (
                <div key={time} className={`flex-1 border-l ${i === 0 ? 'border-transparent' : 'border-neutral-border/50'} px-2 py-3`}>{time}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Grid Body */}
        <div className="overflow-auto flex-1 relative">
          {/* Current Time Indicator Line (Simulation) */}
          <div className="absolute top-0 bottom-0 left-[34%] w-px bg-red-500 z-10 pointer-events-none shadow-[0_0_4px_rgba(239,68,68,0.5)]">
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="absolute top-1 left-2 text-[10px] font-bold text-red-500 bg-white/90 px-1 rounded">11:30</div>
          </div>
          
          <div className="min-w-[1000px] relative">
            
            {/* Group: SYP */}
            <div className="group">
              <div className="sticky top-0 z-10 bg-neutral-surface border-y border-neutral-border px-4 py-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4" /> SYP 中心
              </div>
              {sypRooms.map(room => (
                 <div key={room.id} className="flex h-20 border-b border-neutral-border/50 hover:bg-neutral-surface/30 transition-colors relative group/row">
                   <div className="w-48 md:w-64 sticky left-0 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border bg-white z-20 group-hover/row:bg-neutral-surface/30">
                     <h3 className="font-semibold text-slate-800">{room.name}</h3>
                     <p className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3 h-3" /> 容量: {room.capacity}</p>
                   </div>
                   <div className="flex-1 relative grid-lines">
                     {TIMELINE_EVENTS.filter(e => e.room === room.name || (room.type === 'Activity Room' && e.room === 'Activity Room 1') || (room.type === 'Counseling Room' && e.room === 'Counseling Room A') || (room.type === 'Hall' && e.room === 'Multi-purpose Hall')).map(event => (
                        <div key={event.id} className="absolute top-3 bottom-3 p-1" style={{ left: event.left, width: event.width }}>
                          <div className={`h-full w-full border-l-4 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden relative ${getBadgeColor(event.colorClass)}`}>
                            <div className="p-2 h-full flex flex-col justify-center">
                              <p className="text-xs font-bold truncate flex items-center gap-1">
                                {event.type === 'Maintenance' && <Wrench className="w-3 h-3" />}
                                {event.type === 'Private' && <Lock className="w-3 h-3" />}
                                {event.title}
                              </p>
                              <p className={`text-[10px] truncate ${getSubTextColor(event.colorClass)}`}>
                                {event.type === 'Group' && '小組活動 • '} 
                                {event.type === 'Meeting' && '內部 • '}
                                {event.booker}
                              </p>
                            </div>
                          </div>
                        </div>
                     ))}
                   </div>
                 </div>
              ))}
            </div>

            {/* Group: Pacific */}
            <div className="group">
              <div className="sticky top-0 z-10 bg-neutral-surface border-y border-neutral-border px-4 py-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Pacific 中心
              </div>
               {pacificRooms.map(room => (
                 <div key={room.id} className="flex h-20 border-b border-neutral-border/50 hover:bg-neutral-surface/30 transition-colors relative group/row">
                   <div className="w-48 md:w-64 sticky left-0 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border bg-white z-20 group-hover/row:bg-neutral-surface/30">
                     <h3 className="font-semibold text-slate-800">{room.name}</h3>
                     <p className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3 h-3" /> 容量: {room.capacity}</p>
                   </div>
                   <div className="flex-1 relative grid-lines">
                     {TIMELINE_EVENTS.filter(e => e.room === room.name || (room.type === 'Conference Room' && e.room === 'Meeting Room B') || (room.type === 'Dance Studio' && e.room === 'Dance Studio')).map(event => (
                        <div key={event.id} className="absolute top-3 bottom-3 p-1" style={{ left: event.left, width: event.width }}>
                          <div className={`h-full w-full border-l-4 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden relative ${getBadgeColor(event.colorClass)}`}>
                            <div className="p-2 h-full flex flex-col justify-center">
                               <p className="text-xs font-bold truncate flex items-center gap-1">
                                {event.type === 'Maintenance' && <Wrench className="w-3 h-3" />}
                                {event.type === 'Private' && <Lock className="w-3 h-3" />}
                                {event.title}
                              </p>
                              <p className={`text-[10px] truncate ${getSubTextColor(event.colorClass)}`}>
                                {event.type === 'Group' && '小組活動 • '} 
                                {event.type === 'Meeting' && '內部 • '}
                                {event.booker}
                              </p>
                            </div>
                          </div>
                        </div>
                     ))}
                   </div>
                 </div>
              ))}
            </div>

          </div>
        </div>
      </div>
      
      {/* Footer / Status Bar */}
      <footer className="mt-4 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-2">
        <div className="flex gap-4">
          <span>最後更新: 上午 11:28</span>
          <span className="hidden md:inline">•</span>
          <span>鍵盤快捷鍵: <kbd className="font-mono bg-neutral-surface border border-neutral-border px-1 rounded text-[10px]">Shift</kbd> + <kbd className="font-mono bg-neutral-surface border border-neutral-border px-1 rounded text-[10px]">滾輪</kbd> 用於水平導航</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
          同步中...
        </div>
      </footer>
    </div>
  );
};

export default Timeline;