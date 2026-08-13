import React, { useState, useEffect } from 'react';
import { Camera, LayoutDashboard, BrainCircuit, GraduationCap, Users, Sparkles, CheckCircle2, ShieldCheck, Activity, FileSpreadsheet, UserCheck, LogOut, Mail, Zap, Lock, LogIn } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  atRiskCount: number;
  isGuest?: boolean;
  onLogout?: () => void;
  onRequestLogin?: () => void;
  onBroadcastGmailAlerts?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  atRiskCount,
  isGuest = false,
  onLogout,
  onRequestLogin,
  onBroadcastGmailAlerts,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Analytics Dashboard', icon: LayoutDashboard },
    { id: 'attendance-table', label: 'Attendance Table', icon: FileSpreadsheet },
    { id: 'ai-insights', label: 'Low-Latency AI', icon: Zap, badge: '3.1-FLASH-LITE' },
    { id: 'students', label: 'Student Directory', icon: Users, badge: isGuest ? 'ADMIN' : undefined, lock: isGuest },
    { id: 'scanner', label: 'Face-Vision', icon: Camera, badge: isGuest ? 'ADMIN' : 'LIVE', lock: isGuest },
    { id: 'project-info', label: 'R23 Mini-Project Info', icon: GraduationCap, highlight: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-white transition-all shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 border-b border-slate-800/40 py-2">
          {/* Logo & Sleek Interface Title */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-slate-900 border border-slate-800 shadow-inner">
              <UserCheck className="w-5 h-5 text-cyan-400" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Smart Attendance & Performance Analyzer
                </h1>
              </div>
              <p className="text-[11px] text-slate-400 font-medium uppercase tracking-[0.2em] hidden sm:block">
                Team no 4 project
              </p>
            </div>
          </div>

          {/* User Info & Quick Actions Button */}
          <div className="flex items-center gap-2.5">
            {!isGuest && onBroadcastGmailAlerts && atRiskCount > 0 && (
              <button
                onClick={onBroadcastGmailAlerts}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/50 text-xs font-bold transition-all shadow-md animate-pulse"
                title="Broadcast Gmail low attendance (<75%) warning notifications"
              >
                <Mail className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden sm:inline">Gmail Alerts ({atRiskCount})</span>
              </button>
            )}

            {isGuest ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Mode: <strong className="text-white">Guest (Read-Only)</strong></span>
                </div>
                {onRequestLogin && (
                  <button
                    onClick={onRequestLogin}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-cyan-500/20"
                    title="Sign in as Admin to edit, delete, add student data & send alerts"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign In as Admin</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Admin: <strong className="text-cyan-300">Kiet@2025</strong></span>
                </div>

                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 hover:text-rose-300 border border-slate-800 hover:border-rose-500/40 text-xs font-semibold transition-all shadow-md"
                    title="Log out of system"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Main Tab Navigation Bar */}
        <div className="py-2 w-full">
          <nav className="flex items-center justify-between gap-1 sm:gap-1.5 h-[50px] bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 shadow-xl w-full min-w-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex-1 min-w-0 h-full flex items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-2.5 rounded-xl text-[11px] sm:text-xs font-semibold tracking-tight sm:tracking-wide transition-all whitespace-nowrap text-center ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-cyan-600/40 via-blue-600/40 to-indigo-600/40 border border-cyan-500/50 shadow-md shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                  {item.lock && <Lock className="w-3 h-3 text-amber-400 shrink-0" />}

                  {item.badge && (
                    <span
                      className={`hidden lg:inline-block ml-0.5 text-[8px] sm:text-[9px] font-extrabold font-mono px-1 sm:px-1.5 py-0.5 rounded uppercase shrink-0 ${
                        item.badge === 'LIVE'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse'
                          : item.badge === 'ADMIN'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {item.highlight && (
                    <Sparkles className="hidden lg:block w-3 h-3 text-amber-400 animate-pulse shrink-0" />
                  )}

                  {isActive && (
                    <motion.div
                      layoutId="nav-glow"
                      className="absolute inset-0 rounded-xl bg-cyan-500/10 -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
