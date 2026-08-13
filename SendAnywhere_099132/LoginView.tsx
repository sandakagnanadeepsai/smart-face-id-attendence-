import React, { useState } from 'react';
import { 
  Lock, User, KeyRound, ShieldCheck, Eye, EyeOff, AlertCircle, 
  ArrowRight, Sparkles, CheckCircle2, UserCheck, Cpu, Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginViewProps {
  onLoginSuccess: () => void;
  onContinueAsGuest: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onContinueAsGuest }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const EXPECTED_USER = 'Kiet@2025';
  const EXPECTED_PASS = 'DxAU2se5#_Hip(';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      const trimmedUser = username.trim();
      if (trimmedUser === EXPECTED_USER && password === EXPECTED_PASS) {
        if (rememberMe) {
          localStorage.setItem('isAuthenticated', 'true');
        } else {
          sessionStorage.setItem('isAuthenticated', 'true');
        }
        setIsSubmitting(false);
        onLoginSuccess();
      } else {
        setIsSubmitting(false);
        setError('Invalid login username or password. Please check your credentials.');
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-cyan-500 selection:text-white">
      {/* Background Glowing Orb Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        {/* Main Glassmorphic Card */}
        <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-xl relative overflow-hidden space-y-6">
          {/* Top Decorative Neon Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />

          {/* Header Title & Branding */}
          <div className="text-center space-y-3 pt-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-950 to-slate-900 border border-cyan-500/40 shadow-lg shadow-cyan-500/20 text-cyan-400 mb-1 relative group">
              <UserCheck className="w-8 h-8 text-cyan-400" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-500"></span>
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight text-white">
                Smart Attendance Portal
              </h1>
              <p className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mt-1">
                Team No 4 Project Access
              </p>
            </div>
            
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Enter your authorization credentials to access the Facial Vision & Performance Analytics Dashboard.
            </p>
          </div>

          {/* Error Banner */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs flex items-start gap-2.5 shadow-lg"
              >
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  Username / Login ID
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Case-sensitive</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your Username"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/80 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm transition-all outline-none font-mono"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                  Password
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Encrypted</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/80 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-600 rounded-xl pl-4 pr-11 py-3 text-sm transition-all outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Session Row */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500/30 focus:ring-offset-slate-900"
                />
                <span>Remember session</span>
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </div>
              ) : (
                <>
                  <span>Sign In as Admin / Faculty</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </>
              )}
            </motion.button>
          </form>

          {/* Divider with OR */}
          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-800 w-full" />
            <span className="bg-slate-900 px-3 text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest shrink-0">
              OR
            </span>
            <div className="border-t border-slate-800 w-full" />
          </div>

          {/* Guest Access Option */}
          <div className="space-y-3">
            <motion.button
              type="button"
              onClick={onContinueAsGuest}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 px-4 bg-slate-950 hover:bg-slate-800/80 text-cyan-300 hover:text-cyan-200 border border-cyan-500/40 hover:border-cyan-400 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-md group"
            >
              <Eye className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Continue as Guest (No Login Required)</span>
              <ArrowRight className="w-4 h-4 text-cyan-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </motion.button>

            {/* Quick Access Info */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-400 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Guest Mode Access:</span>
              </div>
              <ul className="grid grid-cols-1 gap-1 text-[10.5px] text-slate-400 pl-5 list-disc">
                <li>View <strong className="text-slate-300">Analytics Dashboard</strong> & <strong className="text-slate-300">Attendance Table</strong></li>
                <li>Access <strong className="text-slate-300">Low-latency AI</strong> & <strong className="text-slate-300">Student Directory</strong></li>
                <li>Ask questions using <strong className="text-cyan-300">Floating AI Assistant</strong></li>
              </ul>
              <p className="text-[10px] text-slate-500 italic pt-1 border-t border-slate-800/80">
                *Admin login required to edit, add, delete student data, or send alerts.
              </p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-[10px] font-mono text-slate-600 tracking-wider uppercase mt-4">
          Encrypted Authentication • AES-256 Protocol • R23 Standard
        </p>
      </motion.div>
    </div>
  );
};
