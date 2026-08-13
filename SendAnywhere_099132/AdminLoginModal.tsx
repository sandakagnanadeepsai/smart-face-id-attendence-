import React, { useState } from 'react';
import { Lock, ShieldCheck, KeyRound, User, AlertCircle, ArrowRight, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
  actionPrompt?: string;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  actionPrompt,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const EXPECTED_USER = 'Kiet@2025';
  const EXPECTED_PASS = 'DxAU2se5#_Hip(';

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      const trimmedUser = username.trim();
      if (trimmedUser === EXPECTED_USER && password === EXPECTED_PASS) {
        localStorage.setItem('isAuthenticated', 'true');
        sessionStorage.removeItem('isGuest');
        localStorage.removeItem('isGuest');
        setIsSubmitting(false);
        onLoginSuccess();
        onClose();
      } else {
        setIsSubmitting(false);
        setError('Invalid admin credentials. Please check your username and password.');
      }
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-slate-900 border border-slate-800 max-w-md w-full rounded-3xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden space-y-5"
        >
          {/* Top Decorative Neon Bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center space-y-2 pt-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/20 mb-1">
              <Lock className="w-7 h-7 text-cyan-400 animate-pulse" />
            </div>

            <h3 className="text-xl font-black text-white tracking-tight">
              Admin Authorization Required
            </h3>

            <p className="text-xs text-cyan-300 font-medium bg-cyan-950/60 p-2.5 rounded-xl border border-cyan-800/50">
              {actionPrompt
                ? `You must sign in as Admin to: ${actionPrompt}`
                : 'Sign in with Faculty / Admin credentials to modify student data, send alerts, or log biometric attendance.'}
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username (Kiet@2025)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white placeholder-slate-600 rounded-xl px-3.5 py-2.5 text-xs font-mono outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white placeholder-slate-600 rounded-xl px-3.5 py-2.5 text-xs font-mono outline-none"
              />
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs font-bold rounded-xl transition-all"
              >
                Cancel (Stay Guest)
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 px-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md shadow-cyan-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? (
                  <span>Verifying...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="text-center text-[10px] text-slate-500 font-mono">
            Guest mode keeps full view access to Analytics, Attendance Table, Low-Latency AI, Directory & AI Assistant.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
