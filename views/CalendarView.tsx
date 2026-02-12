import React from 'react';

const CalendarView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display min-h-screen flex flex-col transition-colors duration-200">
      {/* Global Navigation Bar */}
      <header className="bg-surface-light dark:bg-surface-dark shadow-sm border-b border-slate-200 dark:border-slate-700 z-20 relative">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Logo Placeholder */}
            <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons">diversity_3</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">TWGHs Lok Kwan District Support Centre</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Room Booking System</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-surface-dark"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-700">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Admin User</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Staff Member</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-primary/20">
                <img
                  alt="Profile"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlPPG0j_0giz2Yf6iEdByJA8ET87c_SFiIjQgrDNrFE5SPbcXCjshMlIY_DSRhneIfA3t0aMu3UtBCr9j--_7oV3FRKVEQMyf5QX4GgyyOXD4pbtfcwujaxbD_y3FeRgFRhWEY1HM-Rv4yjD8uVj5kwqk1L-1u4xC1Wvvl7IOmqfjKvfkSj_0aFDNhww99v49ei-4mD_NAWi_ojF9ctDrL07vazcCrwAzO8rtxYo03tsK1q7oP3xReWkIP15A7mahnNLNhZwFsYUMc"
                />
              </div>
              <button className="text-slate-400 hover:text-red-500 transition-colors">
                <span className="material-icons">logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabbed Navigation */}
      <nav className="bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 -mb-px overflow-x-auto">
            <a className="border-b-2 border-primary text-primary whitespace-nowrap py-4 px-1 text-sm font-semibold flex items-center gap-2" href="#">
              <span className="material-icons text-base">calendar_month</span>
              Monthly Calendar
            </a>
            <a className="border-b-2 border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 whitespace-nowrap py-4 px-1 text-sm font-medium flex items-center gap-2 transition-colors" href="#">
              <span className="material-icons text-base">add_circle_outline</span>
              New Booking
            </a>
            <a className="border-b-2 border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 whitespace-nowrap py-4 px-1 text-sm font-medium flex items-center gap-2 transition-colors" href="#">
              <span className="material-icons text-base">manage_search</span>
              Manage Bookings
            </a>
            <a className="border-b-2 border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 whitespace-nowrap py-4 px-1 text-sm font-medium flex items-center gap-2 transition-colors" href="#">
              <span className="material-icons text-base">info</span>
              Information Board
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Calendar (Span 3 cols on large screens) */}
        <div className="lg:col-span-3 flex flex-col h-full">
          {/* Calendar Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">October 2023</h2>
              <div className="flex bg-surface-light dark:bg-surface-dark rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-0.5">
                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md text-slate-500 dark:text-slate-400 transition-colors">
                  <span className="material-icons text-xl">chevron_left</span>
                </button>
                <button className="px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors">
                  Today
                </button>
                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md text-slate-500 dark:text-slate-400 transition-colors">
                  <span className="material-icons text-xl">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <span className="material-icons text-lg">filter_alt</span>
                </span>
                <select className="pl-10 pr-8 py-2 text-sm border-slate-200 dark:border-slate-700 rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm focus:border-primary focus:ring-primary dark:text-white cursor-pointer">
                  <option>All Rooms</option>
                  <option>Activity Room A</option>
                  <option>Activity Room B</option>
                  <option>Conference Room</option>
                  <option>Counseling Room</option>
                </select>
              </div>
              <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-primary/30 flex items-center gap-2 transition-colors">
                <span className="material-icons text-lg">add</span>
                Book Room
              </button>
            </div>
          </div>
          {/* Calendar Grid Container */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex-grow flex flex-col overflow-hidden">
            {/* Days Header */}
            <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{day}</div>
              ))}
            </div>
            {/* Days Grid */}
            <div className="grid grid-cols-7 flex-grow auto-rows-fr divide-x divide-y divide-slate-200 dark:divide-slate-700 min-h-[600px]">
              {/* Previous Month */}
              <div className="bg-slate-50/30 dark:bg-slate-900/30 p-2 min-h-[100px]">
                <span className="text-slate-400 text-sm font-medium">28</span>
              </div>
              <div className="bg-slate-50/30 dark:bg-slate-900/30 p-2 min-h-[100px]">
                <span className="text-slate-400 text-sm font-medium">29</span>
              </div>
              <div className="bg-slate-50/30 dark:bg-slate-900/30 p-2 min-h-[100px]">
                <span className="text-slate-400 text-sm font-medium">30</span>
              </div>
              {/* Current Month: Oct 1 - Oct 4 */}
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group relative">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">1</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-[10px] font-medium border-l-2 border-blue-500 truncate">
                    09:00 Group Therapy
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">2</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">3</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-[10px] font-medium border-l-2 border-purple-500 truncate">
                    14:00 Art Class
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">4</span>
              </div>
              {/* Week 2 */}
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">5</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">6</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">7</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-primary/20 text-primary-dark dark:text-primary-light text-[10px] font-medium border-l-2 border-primary truncate">
                    10:00 Staff Mtg
                  </div>
                  <div className="px-2 py-1 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-[10px] font-medium border-l-2 border-orange-500 truncate">
                    13:00 Yoga
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">8</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">9</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">10</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-[10px] font-medium border-l-2 border-blue-500 truncate">
                    09:00 Elderly Support
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">11</span>
              </div>
              {/* Week 3 (Contains Today) */}
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">12</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">13</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-[10px] font-medium border-l-2 border-purple-500 truncate">
                    14:00 Knitting Club
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group relative">
                {/* Current Day Indicator */}
                <span className="w-7 h-7 flex items-center justify-center bg-primary text-white rounded-full text-sm font-bold shadow-md shadow-primary/30">14</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-primary/20 text-primary-dark dark:text-primary-light text-[10px] font-medium border-l-2 border-primary truncate shadow-sm">
                    10:00 Management
                  </div>
                  <div className="px-2 py-1 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-[10px] font-medium border-l-2 border-orange-500 truncate shadow-sm">
                    14:30 Volunteer Trn
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">15</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-[10px] font-medium border-l-2 border-gray-500 truncate">
                    10:00 Cleaning
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">16</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">17</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">18</span>
              </div>
              {/* Week 4 */}
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">19</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">20</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-[10px] font-medium border-l-2 border-purple-500 truncate">
                    11:00 Dance
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">21</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">22</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-[10px] font-medium border-l-2 border-blue-500 truncate">
                    09:00 Social Worker
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">23</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">24</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">25</span>
              </div>
              {/* Week 5 */}
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">26</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">27</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">28</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-primary/20 text-primary-dark dark:text-primary-light text-[10px] font-medium border-l-2 border-primary truncate">
                    15:00 Monthly Mtg
                  </div>
                </div>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">29</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">30</span>
              </div>
              <div className="bg-surface-light dark:bg-surface-dark p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[100px] group">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-medium group-hover:text-primary transition-colors">31</span>
                <div className="mt-1 space-y-1">
                  <div className="px-2 py-1 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-[10px] font-medium border-l-2 border-orange-500 truncate">
                    17:00 Halloween Prep
                  </div>
                </div>
              </div>
              <div className="bg-slate-50/30 dark:bg-slate-900/30 p-2 min-h-[100px]">
                <span className="text-slate-400 text-sm font-medium">1</span>
              </div>
            </div>
          </div>
          {/* Legend */}
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary/20 border border-primary"></span>
              <span>Meeting</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-500"></span>
              <span>Group</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-100 dark:bg-purple-900/30 border border-purple-500"></span>
              <span>Activity</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-100 dark:bg-orange-900/30 border border-orange-500"></span>
              <span>Training</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gray-100 dark:bg-gray-700 border border-gray-500"></span>
              <span>Maintenance</span>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Summary (Span 1 col) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Weather / Quick Status Card */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
            <img
              alt="Abstract teal geometric pattern"
              className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC87N2rrQUtWr4aVQl-ZpFV-hLviEajuy0sE5FPn-t71h3dqFmfp0BqMxKzyts1T83jI_T82F3UnPUX2U4nhX06rIqjWcNW1jqrvaV1z5wYM0k2TQehLxGRU4bqwNXpARWntWhNt5rKHpssOOYuFMTWi6cgsTb1P8GD1txw1GJmyG2LoJzqG3LM62s7mRauCWfdIayfVL7DJTjh10AMcLN8SYJhEqpbM6IjM7P3feJF70P9mNa9vjxUqj83xalNOyU0SPYAsAs88Hnf"
            />
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-1">Good Morning!</h3>
              <p className="text-primary-light text-sm mb-4">You have 2 upcoming bookings today.</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-3xl font-bold">14</span>
                  <span className="text-lg font-medium opacity-80">Oct</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-primary-light uppercase tracking-wider font-semibold">Current Time</p>
                  <p className="text-xl font-mono">09:42 AM</p>
                </div>
              </div>
            </div>
          </div>
          {/* Today's Schedule Panel */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col h-[calc(100vh-24rem)] sticky top-24">
            <div className="p-5 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50 rounded-t-xl">
              <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <span className="material-icons text-primary text-xl">event_available</span>
                Today's Overview
              </h3>
              <button className="text-xs text-primary hover:text-primary-dark font-semibold">View All</button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-grow">
              {/* Timeline Item: Past */}
              <div className="flex gap-4 opacity-60">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-slate-400">09:00</span>
                  <div className="h-full w-px bg-slate-200 dark:bg-slate-700 my-1 relative">
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-300"></span>
                  </div>
                </div>
                <div className="flex-grow pb-4">
                  <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                    <h4 className="text-sm font-bold text-slate-600 dark:text-slate-400 line-through">Cleaning Service</h4>
                    <p className="text-xs text-slate-400">Activity Room A</p>
                  </div>
                </div>
              </div>
              {/* Timeline Item: Active/Next */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold text-primary">10:00</span>
                  <div className="h-full w-px bg-primary/30 my-1 relative">
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-white dark:border-surface-dark ring-2 ring-primary/30"></span>
                  </div>
                </div>
                <div className="flex-grow pb-4">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border-l-4 border-primary shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">Management Meeting</h4>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">1h</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-2">
                      <span className="material-icons text-[14px]">meeting_room</span> Conference Room
                    </p>
                    <div className="flex -space-x-2 overflow-hidden">
                      <img
                        alt="Avatar"
                        className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-800 object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCII7FgLJ5Rh5l6sIh_rjYtZsEcPB2bNOIg1ROJ0q1bjpKUCbbAakR3MMYvg5mH_prLPbQn4zRSuOoOZ1eGcSbJ9-sTPlrNHR2rLs7TLlRo-zy6Ot6kexZi49RYBPU-OaA1HfrM33DoNiZePiERXmobJi8QZcE288iF_y-7Pxh1PQEhqbe8Bg-vRzPDcChy2DPCFOO0-QqIsAoQNHpvCQ9zEijlxP0gHUxbQ9E1gqrTJ999ynSgckEVMp1PcrTAcf2CSax3-nGqBZ2"
                      />
                      <img
                        alt="Avatar"
                        className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-800 object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxJmNReazFlfyqUGnsX5jjMvGe1iTgviqxk8---0Z6svcWkszFnR5pw9ViGejMU9x3GlYLy7B82qRSRwp2CiNXOXEA_kGFkClvlEvH7oevWx-z0YG1GlYEaiR4dkPVt2QyZVFwLepSTNiPS8BzuxpjLfmpU5StCifNnvWflLPgCRkfNZeAl5IIReYc1wtGHZKIK67vJCiSkQS7X9mg2Tv8a7Y9iwKFUeSnptmE7EGJ9Bl5-c3EqQmiQRUr_5rpUJ5G5ZAE-LQ24jBd"
                      />
                      <div className="h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-800 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-medium text-slate-500">+3</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Timeline Item: Future */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-slate-500">14:30</span>
                  <div className="h-full w-px bg-slate-200 dark:bg-slate-700 my-1 relative">
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-300"></span>
                  </div>
                </div>
                <div className="flex-grow pb-4">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border-l-4 border-orange-400 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Volunteer Training</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <span className="material-icons text-[14px]">meeting_room</span> Activity Room B
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 rounded-b-xl">
              <button className="w-full py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors shadow-sm flex items-center justify-center gap-2">
                <span className="material-icons text-sm">print</span>
                Print Daily Schedule
              </button>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-primary">85%</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Occupancy Rate</span>
            </div>
            <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-slate-800 dark:text-white">12</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Total Bookings</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CalendarView;