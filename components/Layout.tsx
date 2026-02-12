import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Calendar, PlusCircle, Settings, Info, Bell, LogOut, User } from 'lucide-react';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background-light">
      {/* Global Navigation Bar */}
      <header className="bg-surface-light shadow-sm border-b border-slate-200 z-20 relative">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="hidden md:block">
              <h1 className="text-sm font-bold text-slate-900 leading-tight">東華三院樂群地區支援中心</h1>
              <p className="text-xs text-slate-500">場地預約系統</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">管理員</p>
                <p className="text-xs text-slate-500">職員</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/20">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlPPG0j_0giz2Yf6iEdByJA8ET87c_SFiIjQgrDNrFE5SPbcXCjshMlIY_DSRhneIfA3t0aMu3UtBCr9j--_7oV3FRKVEQMyf5QX4GgyyOXD4pbtfcwujaxbD_y3FeRgFRhWEY1HM-Rv4yjD8uVj5kwqk1L-1u4xC1Wvvl7IOmqfjKvfkSj_0aFDNhww99v49ei-4mD_NAWi_ojF9ctDrL07vazcCrwAzO8rtxYo03tsK1q7oP3xReWkIP15A7mahnNLNhZwFsYUMc" 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <button className="text-slate-400 hover:text-red-500 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabbed Navigation */}
      <nav className="bg-surface-light border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 -mb-px overflow-x-auto">
            <NavLink 
              to="/" 
              className={({ isActive }) => `
                whitespace-nowrap py-4 px-1 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors
                ${isActive ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
              `}
            >
              <Calendar className="w-5 h-5" />
              月曆概覽
            </NavLink>
            <NavLink 
              to="/timeline" 
              className={({ isActive }) => `
                whitespace-nowrap py-4 px-1 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors
                ${isActive ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
              `}
            >
              <Settings className="w-5 h-5" />
              每日時間表
            </NavLink>
            <NavLink 
              to="/new-booking" 
              className={({ isActive }) => `
                whitespace-nowrap py-4 px-1 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors
                ${isActive ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
              `}
            >
              <PlusCircle className="w-5 h-5" />
              新增預約
            </NavLink>
            <a href="#" className="border-b-2 border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 whitespace-nowrap py-4 px-1 text-sm font-medium flex items-center gap-2 transition-colors">
              <Info className="w-5 h-5" />
              資訊公告
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>
      
      <footer className="border-t border-slate-200 mt-auto py-6 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2023 東華三院樂群地區支援中心.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">幫助</a>
            <a href="#" className="hover:text-primary transition-colors">私隱政策</a>
            <a href="#" className="hover:text-primary transition-colors">聯絡支援</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;