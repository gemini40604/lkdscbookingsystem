import React from 'react';
import { ChevronLeft, ChevronRight, Filter, Plus, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { MOCK_BOOKINGS, CURRENT_DATE } from '../constants';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  // Generate calendar days
  const getCalendarDays = () => {
    const days = [];
    // Previous month filler
    for (let i = 28; i <= 30; i++) {
      days.push({ day: i, isCurrentMonth: false, events: [] });
    }
    // Current month (Oct has 31 days)
    for (let i = 1; i <= 31; i++) {
      const dateStr = `2023-10-${i.toString().padStart(2, '0')}`;
      const dayEvents = MOCK_BOOKINGS.filter(b => b.date === dateStr);
      days.push({ day: i, isCurrentMonth: true, events: dayEvents, isToday: i === 14 });
    }
    // Next month filler
    days.push({ day: 1, isCurrentMonth: false, events: [] });
    return days;
  };

  const calendarDays = getCalendarDays();

  const getBadgeColor = (colorClass: string) => {
    switch (colorClass) {
      case 'primary': return 'bg-primary/20 text-primary-dark border-primary';
      case 'blue': return 'bg-blue-100 text-blue-700 border-blue-500';
      case 'purple': return 'bg-purple-100 text-purple-700 border-purple-500';
      case 'orange': return 'bg-orange-100 text-orange-700 border-orange-500';
      case 'gray': return 'bg-gray-100 text-gray-700 border-gray-500';
      default: return 'bg-gray-100 text-gray-700 border-gray-500';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Left Column: Calendar (Span 3 cols on large screens) */}
      <div className="lg:col-span-3 flex flex-col h-full">
        {/* Calendar Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900">2023年 10月</h2>
            <div className="flex bg-surface-light rounded-lg shadow-sm border border-slate-200 p-0.5">
              <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors">
                今天
              </button>
              <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Filter className="w-4 h-4" />
              </span>
              <select className="pl-10 pr-8 py-2 text-sm border-slate-200 rounded-lg bg-surface-light shadow-sm focus:border-primary focus:ring-primary cursor-pointer outline-none">
                <option>所有房間</option>
                <option>活動室 A</option>
                <option>活動室 B</option>
                <option>會議室</option>
                <option>輔導室</option>
              </select>
            </div>
            <Link to="/new-booking" className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-primary/30 flex items-center gap-2 transition-colors">
              <Plus className="w-5 h-5" />
              預約房間
            </Link>
          </div>
        </div>

        {/* Calendar Grid Container */}
        <div className="bg-surface-light rounded-xl shadow-sm border border-slate-200 flex-grow flex flex-col overflow-hidden">
          {/* Days Header */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/50">
            {['週日', '週一', '週二', '週三', '週四', '週五', '週六'].map(day => (
              <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wide">{day}</div>
            ))}
          </div>
          {/* Days Grid */}
          <div className="grid grid-cols-7 flex-grow auto-rows-fr divide-x divide-y divide-slate-200 min-h-[600px]">
            {calendarDays.map((dayObj, index) => (
              <div 
                key={index} 
                className={`
                  p-2 transition-colors min-h-[100px] group relative
                  ${dayObj.isCurrentMonth ? 'bg-surface-light hover:bg-slate-50' : 'bg-slate-50/30'}
                `}
              >
                {dayObj.isToday ? (
                  <span className="w-7 h-7 flex items-center justify-center bg-primary text-white rounded-full text-sm font-bold shadow-md shadow-primary/30 mb-1">
                    {dayObj.day}
                  </span>
                ) : (
                  <span className={`text-sm font-medium transition-colors ${dayObj.isCurrentMonth ? 'text-slate-700 group-hover:text-primary' : 'text-slate-400'}`}>
                    {dayObj.day}
                  </span>
                )}
                
                <div className="mt-1 space-y-1">
                  {dayObj.events.map(event => (
                    <div 
                      key={event.id} 
                      className={`px-2 py-1 rounded text-[10px] font-medium border-l-2 truncate cursor-pointer hover:opacity-80 ${getBadgeColor(event.colorClass)}`}
                    >
                      {event.startTime} {event.title}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary/20 border border-primary"></span>
            <span>會議</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-100 border border-blue-500"></span>
            <span>小組</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-100 border border-purple-500"></span>
            <span>活動</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-100 border border-orange-500"></span>
            <span>培訓</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-100 border border-gray-500"></span>
            <span>維護</span>
          </div>
        </div>
      </div>

      {/* Right Column: Quick Summary */}
      <div className="lg:col-span-1 space-y-6">
        {/* Weather / Quick Status Card */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <img 
            alt="Abstract background" 
            className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC87N2rrQUtWr4aVQl-ZpFV-hLviEajuy0sE5FPn-t71h3dqFmfp0BqMxKzyts1T83jI_T82F3UnPUX2U4nhX06rIqjWcNW1jqrvaV1z5wYM0k2TQehLxGRU4bqwNXpARWntWhNt5rKHpssOOYuFMTWi6cgsTb1P8GD1txw1GJmyG2LoJzqG3LM62s7mRauCWfdIayfVL7DJTjh10AMcLN8SYJhEqpbM6IjM7P3feJF70P9mNa9vjxUqj83xalNOyU0SPYAsAs88Hnf" 
          />
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">早安!</h3>
            <p className="text-primary-light text-sm mb-4">今天您有 2 個即將到來的預約。</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-3xl font-bold">14</span>
                <span className="text-lg font-medium opacity-80 ml-1">10月</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-primary-light uppercase tracking-wider font-semibold">現在時間</p>
                <p className="text-xl font-mono">09:42 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Schedule Panel */}
        <div className="bg-surface-light rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-24rem)] sticky top-24">
          <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <CalendarIcon className="text-primary w-5 h-5" />
              今日概覽
            </h3>
            <button className="text-xs text-primary hover:text-primary-dark font-semibold">查看全部</button>
          </div>
          
          <div className="p-5 space-y-4 overflow-y-auto flex-grow">
            {/* Timeline Item: Past */}
            <div className="flex gap-4 opacity-60">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-400">09:00</span>
                <div className="h-full w-px bg-slate-200 my-1 relative">
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-300"></span>
                </div>
              </div>
              <div className="flex-grow pb-4">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-600 line-through">清潔服務</h4>
                  <p className="text-xs text-slate-400">活動室 A</p>
                </div>
              </div>
            </div>

            {/* Timeline Item: Active */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-primary">10:00</span>
                <div className="h-full w-px bg-primary/30 my-1 relative">
                  <span className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-white ring-2 ring-primary/30"></span>
                </div>
              </div>
              <div className="flex-grow pb-4">
                <div className="bg-white p-3 rounded-lg border-l-4 border-primary shadow-sm ring-1 ring-slate-100">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-bold text-slate-900">管理層會議</h4>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">1h</span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-2">
                    <MapPin className="w-3 h-3" /> 會議室
                  </p>
                  <div className="flex -space-x-2 overflow-hidden">
                    <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCII7FgLJ5Rh5l6sIh_rjYtZsEcPB2bNOIg1ROJ0q1bjpKUCbbAakR3MMYvg5mH_prLPbQn4zRSuOoOZ1eGcSbJ9-sTPlrNHR2rLs7TLlRo-zy6Ot6kexZi49RYBPU-OaA1HfrM33DoNiZePiERXmobJi8QZcE288iF_y-7Pxh1PQEhqbe8Bg-vRzPDcChy2DPCFOO0-QqIsAoQNHpvCQ9zEijlxP0gHUxbQ9E1gqrTJ999ynSgckEVMp1PcrTAcf2CSax3-nGqBZ2" alt="" />
                    <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxJmNReazFlfyqUGnsX5jjMvGe1iTgviqxk8---0Z6svcWkszFnR5pw9ViGejMU9x3GlYLy7B82qRSRwp2CiNXOXEA_kGFkClvlEvH7oevWx-z0YG1GlYEaiR4dkPVt2QyZVFwLepSTNiPS8BzuxpjLfmpU5StCifNnvWflLPgCRkfNZeAl5IIReYc1wtGHZKIK67vJCiSkQS7X9mg2Tv8a7Y9iwKFUeSnptmE7EGJ9Bl5-c3EqQmiQRUr_5rpUJ5G5ZAE-LQ24jBd" alt="" />
                    <div className="h-6 w-6 rounded-full ring-2 ring-white bg-slate-100 flex items-center justify-center text-[10px] font-medium text-slate-500">+3</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Item: Future */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-500">14:30</span>
                <div className="h-full w-px bg-slate-200 my-1 relative">
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-300"></span>
                </div>
              </div>
              <div className="flex-grow pb-4">
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400 shadow-sm ring-1 ring-slate-100">
                  <h4 className="text-sm font-bold text-slate-900">義工培訓</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> 活動室 B
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-200 bg-slate-50/50 rounded-b-xl">
            <button className="w-full py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              列印日程表
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-light p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-primary">85%</span>
            <span className="text-xs text-slate-500 mt-1">使用率</span>
          </div>
          <div className="bg-surface-light p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-slate-800">12</span>
            <span className="text-xs text-slate-500 mt-1">總預約</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;