import React from 'react';

const TimelineView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col overflow-hidden">
      {/* Top Navigation / Branding */}
      <nav className="bg-white dark:bg-background-dark border-b border-neutral-border dark:border-slate-700 px-6 py-3 flex items-center justify-between shadow-sm z-30 relative">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons">meeting_room</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Room Booking System</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">TWGHs Lok Kwan District Support Centre</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 bg-neutral-surface dark:bg-slate-800 px-3 py-1.5 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            System Online
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-white dark:border-slate-600 shadow-sm relative">
            <img
              alt="Profile Picture"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiRL7ZkwY9kYgvv2FEFFNIZlKaIm4SdPyRgzVbuZ43m29BeJ3GBH8pfEyq9yBbc0ZkGOzt_mZDaNcFd5TIiyttXBtJ8ZGzMlwFTxxt-ZOPu4bQAUmX_3Y2358gZSCQWMAp47Pwf4kYjH8rsBSNqb9Sz4HkxXl9aBSVw0ff-BrR6Mg1X5w8NqMoGeb0L7EXqLw2SGsHmEPKJcpMTzTPakuRsIvhFEkDNweb5OCz5LOM55cr3TEdFe7Rly4pm6TDfhytbCGR5Qd7tLP4"
            />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden max-w-[1920px] mx-auto w-full">
        {/* Header Controls */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          {/* Left: Date & Center Filter */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-neutral-border dark:border-slate-700 p-1">
              <button className="p-2 hover:bg-neutral-surface dark:hover:bg-slate-700 rounded-md text-slate-500 transition-colors">
                <span className="material-icons text-xl">chevron_left</span>
              </button>
              <div className="flex items-center gap-2 px-4 border-x border-neutral-border dark:border-slate-700">
                <span className="material-icons text-primary text-xl">calendar_today</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">Today, Oct 24</span>
              </div>
              <button className="p-2 hover:bg-neutral-surface dark:hover:bg-slate-700 rounded-md text-slate-500 transition-colors">
                <span className="material-icons text-xl">chevron_right</span>
              </button>
            </div>
            <div className="flex bg-neutral-surface dark:bg-slate-800 p-1 rounded-lg">
              <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-white dark:bg-slate-700 text-primary shadow-sm transition-all">All Centers</button>
              <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all">SYP</button>
              <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all">Pacific</button>
            </div>
          </div>
          {/* Right: Legend & Actions */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 hidden lg:flex">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span>Internal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Group Activity</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                <span>Private</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span>Maintenance</span>
              </div>
            </div>
            <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg shadow-md shadow-primary/20 flex items-center gap-2 font-medium transition-all transform active:scale-95">
              <span className="material-icons text-sm">add</span>
              New Booking
            </button>
          </div>
        </header>

        {/* Timeline Container */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-neutral-border dark:border-slate-700 flex-1 flex flex-col overflow-hidden relative">
          {/* Timeline Header (Time Scale) */}
          <div className="flex border-b border-neutral-border dark:border-slate-700 bg-neutral-surface/50 dark:bg-slate-800/50 backdrop-blur-sm z-20">
            {/* Empty corner for sticky col */}
            <div className="w-48 md:w-64 flex-shrink-0 sticky left-0 z-20 bg-neutral-surface/50 dark:bg-slate-800/50 border-r border-neutral-border dark:border-slate-700 p-4 font-bold text-slate-700 dark:text-slate-200 text-sm flex items-center after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
              Rooms
            </div>
            {/* Time Markers */}
            <div className="flex-1 overflow-hidden">
              <div className="flex min-w-[1000px] h-12 text-xs text-slate-400 font-medium">
                {/* Generates 12 hours from 09:00 to 20:00 */}
                <div className="flex-1 border-l border-transparent px-2 py-3">09:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">10:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">11:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">12:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">13:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">14:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">15:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">16:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">17:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">18:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">19:00</div>
                <div className="flex-1 border-l border-neutral-border/50 dark:border-slate-700 px-2 py-3">20:00</div>
              </div>
            </div>
          </div>

          {/* Scrollable Grid Body */}
          <div className="overflow-auto flex-1 custom-scrollbar relative">
            {/* Current Time Indicator Line (Absolute positioning simulation) */}
            <div className="absolute top-0 bottom-0 left-[34rem] w-px bg-red-500 z-10 pointer-events-none shadow-[0_0_4px_rgba(239,68,68,0.5)]">
              <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="absolute top-1 left-2 text-[10px] font-bold text-red-500 bg-white/90 px-1 rounded">11:30</div>
            </div>
            <div className="min-w-[calc(1000px+12rem)] md:min-w-[calc(1000px+16rem)] relative">
              {/* Center Group: SYP */}
              <div className="group">
                {/* Group Header */}
                <div className="sticky top-0 z-10 bg-neutral-surface dark:bg-slate-700 border-y border-neutral-border dark:border-slate-600 px-4 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <span className="material-icons text-base">location_on</span> SYP Center
                </div>
                {/* Row 1 */}
                <div className="flex h-20 border-b border-neutral-border/50 dark:border-slate-700/50 hover:bg-neutral-surface/30 transition-colors relative">
                  <div className="w-48 md:w-64 sticky left-0 z-20 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border dark:border-slate-700 bg-white dark:bg-slate-800 after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">Activity Room 1</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-icons text-[10px]">people</span> Capacity: 30</p>
                  </div>
                  <div className="flex-1 relative bg-[linear-gradient(to_right,#eef2f2_1px,transparent_1px)] bg-[size:8.33%_100%]">
                    {/* Booking Block: 09:00 - 11:00 (2/12 width = 16.66%) */}
                    <div className="absolute top-3 bottom-3 left-[0%] w-[16.66%] p-1">
                      <div className="h-full w-full bg-blue-100 dark:bg-blue-900/40 border-l-4 border-blue-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden relative">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-blue-800 dark:text-blue-200 truncate">Elderly Yoga Class</p>
                          <p className="text-[10px] text-blue-600 dark:text-blue-300 truncate">Group Activity • Sarah Lee</p>
                        </div>
                        {/* Tooltip */}
                        <div className="absolute hidden group-hover/block:block z-50 top-full left-0 mt-2 w-48 bg-slate-800 text-white text-xs rounded p-2 shadow-xl">
                          09:00 - 11:00<br />Recurring Event
                        </div>
                      </div>
                    </div>
                    {/* Booking Block: 13:00 - 14:30 (start at 4/12 = 33.33%, width 1.5/12 = 12.5%) */}
                    <div className="absolute top-3 bottom-3 left-[33.33%] w-[12.5%] p-1">
                      <div className="h-full w-full bg-primary/10 dark:bg-primary/20 border-l-4 border-primary rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-primary-hover dark:text-teal-200 truncate">Staff Meeting</p>
                          <p className="text-[10px] text-primary/80 dark:text-teal-300 truncate">Internal • Admin Team</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Row 2 */}
                <div className="flex h-20 border-b border-neutral-border/50 dark:border-slate-700/50 hover:bg-neutral-surface/30 transition-colors relative">
                  <div className="w-48 md:w-64 sticky left-0 z-20 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border dark:border-slate-700 bg-white dark:bg-slate-800 after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">Counseling Room A</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-icons text-[10px]">people</span> Capacity: 4</p>
                  </div>
                  <div className="flex-1 relative bg-[linear-gradient(to_right,#eef2f2_1px,transparent_1px)] bg-[size:8.33%_100%]">
                    {/* Booking Block: 15:00 - 16:00 (start at 6/12 = 50%, width 1/12 = 8.33%) */}
                    <div className="absolute top-3 bottom-3 left-[50%] w-[8.33%] p-1">
                      <div className="h-full w-full bg-purple-100 dark:bg-purple-900/40 border-l-4 border-purple-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-purple-800 dark:text-purple-200 truncate">Private Counseling</p>
                          <p className="text-[10px] text-purple-600 dark:text-purple-300 truncate">Mr. Chan</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Row 3 */}
                <div className="flex h-20 border-b border-neutral-border/50 dark:border-slate-700/50 hover:bg-neutral-surface/30 transition-colors relative">
                  <div className="w-48 md:w-64 sticky left-0 z-20 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border dark:border-slate-700 bg-white dark:bg-slate-800 after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">Multi-purpose Hall</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-icons text-[10px]">people</span> Capacity: 100</p>
                  </div>
                  <div className="flex-1 relative bg-[linear-gradient(to_right,#eef2f2_1px,transparent_1px)] bg-[size:8.33%_100%]">
                    {/* Booking Block: 09:30 - 12:30 */}
                    <div className="absolute top-3 bottom-3 left-[4.16%] w-[25%] p-1">
                      <div className="h-full w-full bg-blue-100 dark:bg-blue-900/40 border-l-4 border-blue-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-blue-800 dark:text-blue-200 truncate">Community Dance</p>
                          <p className="text-[10px] text-blue-600 dark:text-blue-300 truncate">Open to Public</p>
                        </div>
                      </div>
                    </div>
                    {/* Booking Block: 14:00 - 18:00 */}
                    <div className="absolute top-3 bottom-3 left-[41.66%] w-[33.33%] p-1">
                      <div className="h-full w-full bg-amber-100 dark:bg-amber-900/40 border-l-4 border-amber-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden opacity-90">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-amber-800 dark:text-amber-200 truncate flex items-center gap-1"><span className="material-icons text-[10px]">build</span> Maintenance</p>
                          <p className="text-[10px] text-amber-600 dark:text-amber-300 truncate">Floor Polishing</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Center Group: Pacific */}
              <div className="group">
                <div className="sticky top-0 z-10 bg-neutral-surface dark:bg-slate-700 border-y border-neutral-border dark:border-slate-600 px-4 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <span className="material-icons text-base">location_on</span> Pacific Center
                </div>
                {/* Row 4 */}
                <div className="flex h-20 border-b border-neutral-border/50 dark:border-slate-700/50 hover:bg-neutral-surface/30 transition-colors relative">
                  <div className="w-48 md:w-64 sticky left-0 z-20 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border dark:border-slate-700 bg-white dark:bg-slate-800 after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">Meeting Room B</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-icons text-[10px]">people</span> Capacity: 8</p>
                  </div>
                  <div className="flex-1 relative bg-[linear-gradient(to_right,#eef2f2_1px,transparent_1px)] bg-[size:8.33%_100%]">
                    {/* Booking Block: 10:00 - 11:30 */}
                    <div className="absolute top-3 bottom-3 left-[8.33%] w-[12.5%] p-1">
                      <div className="h-full w-full bg-primary/10 dark:bg-primary/20 border-l-4 border-primary rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-primary-hover dark:text-teal-200 truncate">Volunteer Training</p>
                          <p className="text-[10px] text-primary/80 dark:text-teal-300 truncate">Internal</p>
                        </div>
                      </div>
                    </div>
                    {/* Booking Block: 16:00 - 18:00 */}
                    <div className="absolute top-3 bottom-3 left-[58.33%] w-[16.66%] p-1">
                      <div className="h-full w-full bg-purple-100 dark:bg-purple-900/40 border-l-4 border-purple-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-purple-800 dark:text-purple-200 truncate">Case Review</p>
                          <p className="text-[10px] text-purple-600 dark:text-purple-300 truncate">Private</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Row 5 */}
                <div className="flex h-20 border-b border-neutral-border/50 dark:border-slate-700/50 hover:bg-neutral-surface/30 transition-colors relative">
                  <div className="w-48 md:w-64 sticky left-0 z-20 flex-shrink-0 flex flex-col justify-center px-4 border-r border-neutral-border dark:border-slate-700 bg-white dark:bg-slate-800 after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:bg-slate-200 dark:after:bg-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">Dance Studio</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1"><span className="material-icons text-[10px]">people</span> Capacity: 25</p>
                  </div>
                  <div className="flex-1 relative bg-[linear-gradient(to_right,#eef2f2_1px,transparent_1px)] bg-[size:8.33%_100%]">
                    {/* Booking Block: 14:00 - 17:00 */}
                    <div className="absolute top-3 bottom-3 left-[41.66%] w-[25%] p-1">
                      <div className="h-full w-full bg-blue-100 dark:bg-blue-900/40 border-l-4 border-blue-500 rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group/block overflow-hidden">
                        <div className="p-2 h-full flex flex-col justify-center">
                          <p className="text-xs font-bold text-blue-800 dark:text-blue-200 truncate">Hip Hop Teens</p>
                          <p className="text-[10px] text-blue-600 dark:text-blue-300 truncate">Group Activity</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer / Status Bar */}
        <footer className="mt-4 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400 gap-2">
          <div className="flex gap-4">
            <span>Last updated: 11:28 AM</span>
            <span className="hidden md:inline">•</span>
            <span>Keyboard Shortcuts: <kbd className="font-mono bg-neutral-surface border border-neutral-border px-1 rounded text-[10px]">Shift</kbd> + <kbd className="font-mono bg-neutral-surface border border-neutral-border px-1 rounded text-[10px]">Scroll</kbd> for horizontal nav</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
            Syncing...
          </div>
        </footer>
      </main>
    </div>
  );
};

export default TimelineView;