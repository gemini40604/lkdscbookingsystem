import React from 'react';

const ManageBookingsView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-neutral-text font-display antialiased min-h-screen">
      {/* Top Navigation Bar */}
      <nav className="bg-white dark:bg-zinc-900 border-b border-primary/10 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-neon-primary rounded-lg flex items-center justify-center">
              <span className="material-icons text-white">corporate_fare</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-zinc-800 dark:text-zinc-100 leading-tight">TWGHs Lok Kwan</h1>
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">District Support Centre</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <button className="text-zinc-500 hover:text-neon-primary transition-colors">
              <span className="material-icons">notifications</span>
            </button>
            <div className="flex items-center space-x-3 border-l pl-6 border-zinc-200 dark:border-zinc-800">
              <div className="text-right">
                <p className="text-sm font-semibold dark:text-white">Admin User</p>
                <p className="text-[10px] text-zinc-500">Super Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-neon-primary/20 flex items-center justify-center">
                <span className="material-icons text-neon-primary">account_circle</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header & Action Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Manage Bookings</h2>
            <p className="text-zinc-500 mt-1">Monitor and organize all room activities and schedules.</p>
          </div>
          <button className="bg-neon-primary hover:bg-opacity-90 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-neon-primary/20">
            <span className="material-icons">add_circle</span>
            <span>Create New Booking</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border border-neon-primary/5 flex flex-wrap gap-4 items-center mb-8">
          <div className="flex-1 min-w-[280px] relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">search</span>
            <input
              className="w-full pl-10 pr-4 py-2 bg-background-light dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-neon-primary/50 transition-all text-sm"
              placeholder="Search activity, booker, or room..."
              type="text"
            />
          </div>
          <div className="flex items-center space-x-3 overflow-x-auto pb-1 md:pb-0">
            <div className="flex flex-col">
              <select className="bg-background-light dark:bg-zinc-800 border-none rounded-lg py-2 pl-3 pr-8 text-sm focus:ring-2 focus:ring-neon-primary/50 cursor-pointer">
                <option>All Locations</option>
                <option>Multi-purpose Room A</option>
                <option>Counseling Room 1</option>
                <option>Training Room B</option>
              </select>
            </div>
            <div className="flex flex-col">
              <select className="bg-background-light dark:bg-zinc-800 border-none rounded-lg py-2 pl-3 pr-8 text-sm focus:ring-2 focus:ring-neon-primary/50 cursor-pointer">
                <option>Category</option>
                <option>Elderly Support</option>
                <option>Youth Programs</option>
                <option>Staff Meeting</option>
              </select>
            </div>
            <div className="flex flex-col">
              <button className="bg-background-light dark:bg-zinc-800 text-sm py-2 px-4 rounded-lg flex items-center space-x-2 hover:bg-neon-primary/10 transition-colors">
                <span className="material-icons text-sm text-zinc-500">calendar_today</span>
                <span>Date Range</span>
                <span className="material-icons text-sm text-zinc-400">expand_more</span>
              </button>
            </div>
            <button className="p-2 text-zinc-400 hover:text-neon-primary transition-colors">
              <span className="material-icons">filter_list</span>
            </button>
          </div>
        </div>

        {/* Booking List */}
        <div className="space-y-4">
          {/* Card Item 1 */}
          <div className="group bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md hover:border-neon-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
              <div className="w-16 h-16 bg-neon-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <span className="material-icons text-neon-primary text-3xl">self_improvement</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="font-bold text-lg text-neon-primary">Senior Yoga Class</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-neon-primary/20 text-neon-primary text-[10px] font-bold uppercase tracking-wide">Recurring</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-zinc-500">
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">event</span>
                    <span>Every Tue, Thu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">schedule</span>
                    <span>10:00 - 11:30 AM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">person</span>
                    <span>Mary Wong</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">room</span>
                    <span>Multi-purpose Room A</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 self-end md:self-center">
              <button className="p-2.5 rounded-lg text-neon-primary hover:bg-neon-primary/10 transition-all border border-transparent hover:border-neon-primary/20" title="Edit Booking">
                <span className="material-icons">edit</span>
              </button>
              <button className="p-2.5 rounded-lg text-red-400 hover:bg-red-50 transition-all border border-transparent hover:border-red-100" title="Delete Booking">
                <span className="material-icons text-[22px]">delete_outline</span>
              </button>
            </div>
          </div>

          {/* Card Item 2 */}
          <div className="group bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md hover:border-neon-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
              <div className="w-16 h-16 bg-neon-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <span className="material-icons text-neon-primary text-3xl">groups</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="font-bold text-lg text-neon-primary">Staff Monthly Review</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-[10px] font-bold uppercase tracking-wide">Single Event</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-zinc-500">
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">event</span>
                    <span>Oct 28, 2023</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">schedule</span>
                    <span>02:00 - 04:00 PM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">person</span>
                    <span>David Chen</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">room</span>
                    <span>Conference Room</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 self-end md:self-center">
              <button className="p-2.5 rounded-lg text-neon-primary hover:bg-neon-primary/10 transition-all border border-transparent hover:border-neon-primary/20" title="Edit Booking">
                <span className="material-icons">edit</span>
              </button>
              <button className="p-2.5 rounded-lg text-red-400 hover:bg-red-50 transition-all border border-transparent hover:border-red-100" title="Delete Booking">
                <span className="material-icons text-[22px]">delete_outline</span>
              </button>
            </div>
          </div>

          {/* Card Item 3 */}
          <div className="group bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md hover:border-neon-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
              <div className="w-16 h-16 bg-neon-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <span className="material-icons text-neon-primary text-3xl">psychology</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="font-bold text-lg text-neon-primary">Youth Counseling Session</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-neon-primary/20 text-neon-primary text-[10px] font-bold uppercase tracking-wide">Recurring</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-zinc-500">
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">event</span>
                    <span>Wed, Fri</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">schedule</span>
                    <span>04:30 - 05:30 PM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">person</span>
                    <span>Sarah Lau</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm text-zinc-400">room</span>
                    <span>Counseling Rm 2</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 self-end md:self-center">
              <button className="p-2.5 rounded-lg text-neon-primary hover:bg-neon-primary/10 transition-all border border-transparent hover:border-neon-primary/20" title="Edit Booking">
                <span className="material-icons">edit</span>
              </button>
              <button className="p-2.5 rounded-lg text-red-400 hover:bg-red-50 transition-all border border-transparent hover:border-red-100" title="Delete Booking">
                <span className="material-icons text-[22px]">delete_outline</span>
              </button>
            </div>
          </div>

          {/* Card Item 4 */}
          <div className="group bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md hover:border-neon-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 opacity-80">
            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                <span className="material-icons text-zinc-400 text-3xl">construction</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="font-bold text-lg text-zinc-600 dark:text-zinc-400">Room Maintenance</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wide">Single Event</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-zinc-400">
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm">event</span>
                    <span>Oct 23, 2023</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm">schedule</span>
                    <span>09:00 - 12:00 PM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm">person</span>
                    <span>System</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="material-icons text-sm">room</span>
                    <span>Main Hall</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 self-end md:self-center">
              <button className="p-2.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all border border-transparent" title="Edit Booking">
                <span className="material-icons">edit</span>
              </button>
              <button className="p-2.5 rounded-lg text-red-400 hover:bg-red-50 transition-all border border-transparent" title="Delete Booking">
                <span className="material-icons text-[22px]">delete_outline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <p className="text-sm text-zinc-500">Showing <span className="font-bold text-zinc-800 dark:text-zinc-200">1-4</span> of <span className="font-bold text-zinc-800 dark:text-zinc-200">24</span> bookings</p>
          <div className="flex space-x-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-neon-primary hover:border-neon-primary transition-all">
              <span className="material-icons text-sm">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-neon-primary text-white font-bold transition-all shadow-md shadow-neon-primary/20">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-neon-primary hover:border-neon-primary transition-all">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-neon-primary hover:border-neon-primary transition-all">3</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-neon-primary hover:border-neon-primary transition-all">
              <span className="material-icons text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </main>

      {/* Map/Location Footer Preview */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="bg-zinc-900 rounded-2xl overflow-hidden relative h-[240px] shadow-xl">
          <div className="absolute inset-0 opacity-40 grayscale group">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb78xZon7fTY2-tjblujgy2ZjNP1L4klJncQm6ggpNlMs0rntUqOsqa-HkUrrOKxYuHbf5AqQc9JI92iDOPz3zIB819GvW7kz-ExY8oJHQpow44VbvJhk3nWmxGzhGIj5vQZJY372tUUhFuKz7KWuUsf4zmDl8L4GivxWcS_4wNbmkP3d9lSsXAQqF4lw_bJD0vxlyeN2NQoWSQlpfe7ucxnFFxgntW5dI9hbLpvkuLJLnUwhkJUFNylJjfps29b7PhVPjzPL61QkT"
              alt="Map Background"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 flex items-center space-x-6">
            <div className="w-16 h-16 bg-neon-primary rounded-xl flex items-center justify-center shadow-lg shadow-neon-primary/30">
              <span className="material-icons text-white text-3xl">location_on</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-xl">Service Locations Map</h3>
              <p className="text-zinc-400 text-sm">View real-time room availability across all center wings.</p>
            </div>
          </div>
          <button className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 border border-white/20">
            <span>Open Interactive Map</span>
            <span className="material-icons text-sm">open_in_new</span>
          </button>
        </div>
      </section>

      <footer className="bg-white dark:bg-zinc-950 py-8 border-t border-neon-primary/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
          <p>© 2023 TWGHs Lok Kwan District Support Centre. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a className="hover:text-neon-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-neon-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-neon-primary transition-colors" href="#">Help Desk</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ManageBookingsView;