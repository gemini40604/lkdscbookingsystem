import React from 'react';

const NewBookingView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col font-display antialiased transition-colors duration-200">
      {/* Navbar */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-icons text-xl">meeting_room</span>
            </div>
            <div>
              <h1 className="font-semibold text-lg leading-tight text-slate-900 dark:text-white">TWGHs Booking</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Lok Kwan District Support Centre</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
              <span className="material-icons">notifications</span>
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm relative">
              <img
                alt="User Avatar"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVMubODoKRbQsq7_liTnVcpWywhdPQPtdnNyVML0948gz-zhtg13dgqOAJvmewXy8ibwyNT-nwPmIYP25839Y3b6UpkQSuyTA6WQYtNUnXIUV5KeBqUXu0RYad9mSk1_nc28CjtJHo8jrXc23jR6hnQ3-CZINqWgCIIbcOXgRe7fpyAgtwnijHJDdlIQyygoP_BO40KNrodJuvxMxVYGTlv3nxcecCDFhrIm8316RQnGFjxfJqDQ9faUmRCFJE5I07t_Gf3pvXYHk_"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb & Header */}
          <div className="mb-6">
            <nav className="flex text-sm text-slate-500 dark:text-slate-400 mb-2">
              <a className="hover:text-primary transition-colors" href="#">Home</a>
              <span className="mx-2">/</span>
              <a className="hover:text-primary transition-colors" href="#">Bookings</a>
              <span className="mx-2">/</span>
              <span className="text-slate-800 dark:text-slate-200 font-medium">New Appointment</span>
            </nav>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Appointment</h2>
          </div>

          <form className="grid grid-cols-1 lg:grid-cols-3 gap-6" onSubmit={(e) => e.preventDefault()}>
            {/* Left Column: Primary Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Section: Basic Info */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="material-icons text-primary">person_outline</span>
                  <h3 className="font-semibold text-lg">Booker Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* User Type */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">User Type</label>
                    <div className="flex gap-2">
                      <label className="cursor-pointer">
                        <input defaultChecked className="peer sr-only" name="user_type" type="radio" />
                        <div className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                          Staff
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="user_type" type="radio" />
                        <div className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                          Member
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" name="user_type" type="radio" />
                        <div className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary transition-all text-sm font-medium">
                          External
                        </div>
                      </label>
                    </div>
                  </div>
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="booker_name">Booker Name</label>
                    <input
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all placeholder:text-slate-400"
                      id="booker_name"
                      placeholder="e.g. John Doe"
                      type="text"
                    />
                  </div>
                  {/* Contact */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="contact_number">Contact Number</label>
                    <input
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all placeholder:text-slate-400"
                      id="contact_number"
                      placeholder="+852 1234 5678"
                      type="tel"
                    />
                  </div>
                </div>
              </div>

              {/* Section: Event Info */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="material-icons text-primary">event_note</span>
                  <h3 className="font-semibold text-lg">Event Details</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="activity_name">Activity Name</label>
                    <input
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all"
                      id="activity_name"
                      placeholder="e.g. Senior Wellness Workshop"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Category</label>
                    <div className="flex flex-wrap gap-2">
                      <label className="cursor-pointer">
                        <input defaultChecked className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">Workshop</span>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">Meeting</span>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">Counseling</span>
                      </label>
                      <label className="cursor-pointer">
                        <input className="peer sr-only" type="checkbox" />
                        <span className="px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">Internal</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="description">
                      Description <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all resize-none"
                      id="description"
                      rows={3}
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Section: Room Selection Grid */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-primary">apartment</span>
                    <h3 className="font-semibold text-lg">Select Room</h3>
                  </div>
                  <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">2 Available</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Room Card 1 (Selected) */}
                  <label className="cursor-pointer group relative">
                    <input defaultChecked className="peer sr-only" name="room_selection" type="radio" />
                    <div className="absolute top-3 right-3 z-10 hidden peer-checked:block">
                      <span className="material-icons text-primary bg-white rounded-full">check_circle</span>
                    </div>
                    <div className="h-full rounded-xl border-2 border-slate-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-800 hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                          <span className="material-icons">meeting_room</span>
                        </div>
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300 px-2 py-1 rounded-full">Cap: 20</span>
                      </div>
                      <h4 className="font-bold text-slate-800 dark:text-white mb-1">Activity Room A</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Projector, Whiteboard, AC</p>
                      <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Available
                      </div>
                    </div>
                  </label>
                  {/* Room Card 2 */}
                  <label className="cursor-pointer group relative">
                    <input className="peer sr-only" name="room_selection" type="radio" />
                    <div className="absolute top-3 right-3 z-10 hidden peer-checked:block">
                      <span className="material-icons text-primary bg-white rounded-full">check_circle</span>
                    </div>
                    <div className="h-full rounded-xl border-2 border-slate-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-800 hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div className="bg-slate-100 dark:bg-slate-700 text-slate-500 p-2 rounded-lg">
                          <span className="material-icons">people_outline</span>
                        </div>
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300 px-2 py-1 rounded-full">Cap: 8</span>
                      </div>
                      <h4 className="font-bold text-slate-800 dark:text-white mb-1">Counseling Room 1</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Private, Soundproof, Sofa</p>
                      <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Available
                      </div>
                    </div>
                  </label>
                  {/* Room Card 3 (Disabled/Booked) */}
                  <div className="relative opacity-60 grayscale cursor-not-allowed">
                    <div className="h-full rounded-xl border-2 border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-900">
                      <div className="flex items-start justify-between mb-2">
                        <div className="bg-slate-200 dark:bg-slate-700 text-slate-400 p-2 rounded-lg">
                          <span className="material-icons">mic_external_on</span>
                        </div>
                        <span className="text-xs font-medium text-slate-400 bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-full">Cap: 50</span>
                      </div>
                      <h4 className="font-bold text-slate-600 dark:text-slate-400 mb-1">Main Hall</h4>
                      <p className="text-sm text-slate-400 dark:text-slate-500 mb-3">Stage, AV System, Podium</p>
                      <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span> Booked (9:00 - 18:00)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Schedule & Summary */}
            <div className="space-y-6">
              {/* Date & Time Picker Card */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border-t-4 border-primary p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-icons text-primary">schedule</span>
                  <h3 className="font-semibold text-lg">Date & Time</h3>
                </div>
                {/* Date Picker Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-icons text-sm">calendar_today</span>
                    </span>
                    <input
                      className="pl-10 w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all text-sm"
                      type="date"
                      defaultValue="2023-10-27"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Time</label>
                    <input
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all text-sm"
                      type="time"
                      defaultValue="10:00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Time</label>
                    <input
                      className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring focus:ring-primary/20 transition-all text-sm"
                      type="time"
                      defaultValue="12:00"
                    />
                  </div>
                </div>
                {/* Recurrence */}
                <div className="mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Recurring?</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input className="sr-only peer" type="checkbox" defaultValue="" />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="hidden text-xs text-slate-500 dark:text-slate-400 mt-2 bg-slate-50 dark:bg-slate-800 p-2 rounded">
                    Repeat every <span className="font-bold text-primary">Week</span> on <span className="font-bold">Friday</span>
                  </div>
                </div>
                {/* Summary Calculation */}
                <div className="bg-primary/5 rounded-lg p-4 border border-primary/10 mb-6">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Duration</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">2 Hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Room</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Activity Room A</span>
                  </div>
                </div>
                {/* Action Buttons */}
                <div className="flex flex-col gap-3">
                  <button
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    type="submit"
                  >
                    <span>Confirm Booking</span>
                    <span className="material-icons text-sm">arrow_forward</span>
                  </button>
                  <button
                    className="w-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium py-3 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
                {/* Alert Box Example */}
                <div className="mt-4 flex gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-lg text-xs items-start">
                  <span className="material-icons text-sm mt-0.5">info</span>
                  <p>Please ensure you clean up the room 5 minutes before your time ends.</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      {/* Simple Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-auto py-6 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2023 TWGHs Lok Kwan District Support Centre.</p>
          <div className="flex gap-4">
            <a className="hover:text-primary transition-colors" href="#">Help</a>
            <a className="hover:text-primary transition-colors" href="#">Privacy</a>
            <a className="hover:text-primary transition-colors" href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NewBookingView;