import React from 'react';

const MobileAgendaView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col items-center">
      {/* Container to simulate mobile width constraints on desktop */}
      <div className="w-full max-w-md min-h-screen bg-background-light dark:bg-background-dark relative shadow-2xl">
        {/* Header Section */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-primary flex items-center justify-center text-white shadow-lg shadow-neon-primary/20">
                <span className="material-icons">home_work</span>
              </div>
              <div>
                <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">TWGHs Lok Kwan</h1>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Support Centre</p>
              </div>
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon-primary/10 text-neon-primary font-bold text-xs hover:bg-neon-primary/20 transition-colors">
              <span className="material-icons text-sm">event</span>
              Today
            </button>
          </div>
          {/* Date Picker Strip */}
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
              {/* Date Item */}
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">MON</span>
                <span className="text-lg font-bold">12</span>
              </button>
              {/* Active Date Item */}
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-neon-primary text-white shadow-xl shadow-neon-primary/30 transform scale-110">
                <span className="text-xs opacity-80 font-medium">TUE</span>
                <span className="text-lg font-bold">13</span>
              </button>
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">WED</span>
                <span className="text-lg font-bold">14</span>
              </button>
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">THU</span>
                <span className="text-lg font-bold">15</span>
              </button>
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">FRI</span>
                <span className="text-lg font-bold">16</span>
              </button>
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">SAT</span>
                <span className="text-lg font-bold">17</span>
              </button>
              <button className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent hover:border-neon-primary/30 transition-all">
                <span className="text-xs text-slate-400 font-medium">SUN</span>
                <span className="text-lg font-bold">18</span>
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 pt-6 pb-32">
          {/* Day Summary */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Tuesday, 13 June 2024</h2>
              <p className="text-sm text-slate-500">4 Bookings Scheduled</p>
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              <span className="material-icons">filter_list</span>
            </button>
          </div>

          {/* Agenda List */}
          <div className="space-y-4">
            {/* Booking Card 1: Therapy Session */}
            <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex">
              <div className="w-2 bg-purple-500"></div>
              <div className="p-4 flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <span className="block text-lg font-bold text-slate-900 dark:text-white">09:30</span>
                  <span className="block text-xs text-slate-400 font-medium uppercase tracking-tighter">11:00 AM</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">Occupational Therapy</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">Therapy</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
                    <span className="material-icons text-sm opacity-60">room</span>
                    Consultation Room B
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-neon-primary text-lg">check_circle</span>
                </div>
              </div>
            </div>

            {/* Booking Card 2: Community Event */}
            <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex">
              <div className="w-2 bg-orange-500"></div>
              <div className="p-4 flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <span className="block text-lg font-bold text-slate-900 dark:text-white">14:00</span>
                  <span className="block text-xs text-slate-400 font-medium uppercase tracking-tighter">16:00 PM</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">Elderly Art Class</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">Community</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
                    <span className="material-icons text-sm opacity-60">room</span>
                    Multi-purpose Hall A
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-slate-300 dark:text-slate-600 text-lg">radio_button_unchecked</span>
                </div>
              </div>
            </div>

            {/* Booking Card 3: Private Booking */}
            <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex">
              <div className="w-2 bg-blue-500"></div>
              <div className="p-4 flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <span className="block text-lg font-bold text-slate-900 dark:text-white">16:30</span>
                  <span className="block text-xs text-slate-400 font-medium uppercase tracking-tighter">17:30 PM</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">Staff Weekly Meeting</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">Meeting</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
                    <span className="material-icons text-sm opacity-60">room</span>
                    Executive Boardroom
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-neon-primary text-lg">check_circle</span>
                </div>
              </div>
            </div>

            {/* Booking Card 4: Pending */}
            <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex opacity-70">
              <div className="w-2 bg-slate-400"></div>
              <div className="p-4 flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <span className="block text-lg font-bold text-slate-900 dark:text-white">18:00</span>
                  <span className="block text-xs text-slate-400 font-medium uppercase tracking-tighter">19:00 PM</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100">Yoga for Seniors</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400">Pending</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
                    <span className="material-icons text-sm opacity-60">room</span>
                    Main Hall
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-amber-500 text-lg">pending</span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Floating Action Button */}
        <button className="absolute bottom-24 right-6 w-14 h-14 rounded-full bg-neon-primary text-white shadow-2xl shadow-neon-primary/50 flex items-center justify-center z-40 transform active:scale-95 transition-transform">
          <span className="material-icons text-3xl">add</span>
        </button>

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-50">
          <div className="px-6 h-20 flex items-center justify-between">
            <button className="flex flex-col items-center gap-1 text-neon-primary">
              <span className="material-icons">calendar_today</span>
              <span className="text-[10px] font-bold uppercase">Calendar</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-neon-primary transition-colors">
              <span className="material-icons">meeting_room</span>
              <span className="text-[10px] font-bold uppercase">Rooms</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-neon-primary transition-colors">
              <span className="material-icons">history</span>
              <span className="text-[10px] font-bold uppercase">My Activity</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-neon-primary transition-colors">
              <span className="material-icons">settings</span>
              <span className="text-[10px] font-bold uppercase">Settings</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Desktop Background Accent */}
      <div className="hidden lg:block fixed inset-0 -z-10 bg-slate-100 dark:bg-slate-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[95vh] border-x border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark pointer-events-none shadow-2xl rounded-3xl"></div>
      </div>
    </div>
  );
};

export default MobileAgendaView;