import React, { useState } from 'react';
import { View } from './types';
import LoginView from './views/LoginView';
import NewBookingView from './views/NewBookingView';
import TimelineView from './views/TimelineView';
import CalendarView from './views/CalendarView';
import ManageBookingsView from './views/ManageBookingsView';
import MobileAgendaView from './views/MobileAgendaView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);

  const renderView = () => {
    switch (currentView) {
      case View.LOGIN:
        return <LoginView onLogin={() => setCurrentView(View.CALENDAR)} />;
      case View.NEW_BOOKING:
        return <NewBookingView />;
      case View.TIMELINE:
        return <TimelineView />;
      case View.CALENDAR:
        return <CalendarView />;
      case View.MANAGE:
        return <ManageBookingsView />;
      case View.MOBILE:
        return <MobileAgendaView />;
      default:
        return <LoginView onLogin={() => setCurrentView(View.CALENDAR)} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-background-light dark:bg-background-dark">
      {renderView()}

      {/* Development Navigation Overlay */}
      <div className="fixed bottom-4 right-4 z-[100] group">
        <button className="w-12 h-12 bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
          <span className="material-icons">menu</span>
        </button>
        <div className="absolute bottom-full right-0 mb-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl p-2 hidden group-hover:block w-48 border border-slate-200 dark:border-slate-700">
          <p className="text-xs font-bold text-slate-500 px-2 py-1 uppercase">Switch View</p>
          {Object.values(View).map((view) => (
            <button
              key={view}
              onClick={() => setCurrentView(view)}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                currentView === view
                  ? 'bg-primary text-white'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {view.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;