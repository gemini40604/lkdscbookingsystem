import React from 'react';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center p-4">
      <main className="w-full max-w-5xl bg-white dark:bg-slate-900 shadow-2xl rounded-xl overflow-hidden flex flex-col md:flex-row min-h-[600px] border border-primary/10">
        {/* Left Side: Visual/Hero Section */}
        <section className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary via-primary/90 to-primary/70 relative items-center justify-center p-12 text-white">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"></path>
                </pattern>
              </defs>
              <rect fill="url(#grid)" height="100%" width="100%"></rect>
            </svg>
          </div>
          <div className="relative z-10 text-center">
            <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
              <span className="material-icons-outlined text-4xl">meeting_room</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Lok Kwan Room Booking</h1>
            <p className="text-white/80 text-lg max-w-xs mx-auto leading-relaxed">
              Efficiently manage community spaces and resources for TWGHs Lok Kwan District Support Centre.
            </p>
            <div className="mt-12 flex flex-col gap-4 text-sm text-white/60">
              <div className="flex items-center justify-center gap-2">
                <span className="material-icons-outlined text-sm">verified_user</span>
                <span>End-to-End Encrypted</span>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent"></div>
        </section>

        {/* Right Side: Login Form */}
        <section className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-16 bg-white dark:bg-slate-900">
          <div className="mb-10 text-center md:text-left">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center text-white">
                <span className="material-icons-outlined">corporate_fare</span>
              </div>
              <span className="font-bold text-primary tracking-tight text-xl uppercase">TWGHs Lok Kwan</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">System Secure Login</h2>
            <p className="text-gray-500 dark:text-gray-400">Welcome back! Please enter your system password to continue.</p>
          </div>

          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg flex items-center gap-3 animate-pulse">
            <span className="material-icons-outlined text-red-500">error_outline</span>
            <p className="text-sm text-red-700 dark:text-red-400 font-medium">Authentication failed. Please check your credentials.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" htmlFor="password">
                System Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-gray-400 text-xl">lock</span>
                </div>
                <input
                  className="block w-full pl-11 pr-12 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-primary/20 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400"
                  id="password"
                  placeholder="••••••••••••"
                  type="password"
                />
                <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-primary transition-colors" type="button">
                  <span className="material-icons-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                <span className="text-gray-600 dark:text-gray-400 group-hover:text-primary transition-colors">Remember device</span>
              </label>
              <a className="text-primary font-medium hover:underline" href="#">Forgot password?</a>
            </div>

            <button
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              type="submit"
            >
              <span>Login to Dashboard</span>
              <span className="material-icons-outlined text-xl">arrow_forward</span>
            </button>

            <div className="pt-8 border-t border-gray-100 dark:border-primary/10 flex items-center justify-center gap-4 grayscale opacity-60">
              <div className="flex items-center gap-1.5">
                <span className="material-icons-outlined text-lg">shield</span>
                <span className="text-xs font-semibold uppercase tracking-widest">Secure Access</span>
              </div>
              <div className="h-1 w-1 bg-gray-300 rounded-full"></div>
              <div className="flex items-center gap-1.5">
                <span className="material-icons-outlined text-lg">public</span>
                <span className="text-xs font-semibold uppercase tracking-widest">SLL Verified</span>
              </div>
            </div>
          </form>

          <footer className="mt-auto pt-10 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              © 2024 TWGHs Lok Kwan District Support Centre. <br className="md:hidden" />
              <a className="underline hover:text-primary" href="#">IT Support Helpdesk</a>
            </p>
          </footer>
        </section>
      </main>

      <button className="fixed bottom-6 right-6 w-12 h-12 bg-white dark:bg-slate-800 border border-gray-200 dark:border-primary/30 rounded-full shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
        <span className="material-icons-outlined">help_outline</span>
      </button>
    </div>
  );
};

export default LoginView;