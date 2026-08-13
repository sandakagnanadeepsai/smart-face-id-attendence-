import React, { useEffect } from 'react';
import { ToastAlert, Student } from '../types';
import { Mail, CheckCircle2, AlertTriangle, X, Send, ExternalLink, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ToastNotificationProps {
  toasts: ToastAlert[];
  onDismiss: (id: string) => void;
  onSelectStudent?: (student: Student) => void;
  onResendGmail?: (student: Student) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({
  toasts,
  onDismiss,
  onSelectStudent,
  onResendGmail,
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full px-4 sm:px-0 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onDismiss={onDismiss}
            onSelectStudent={onSelectStudent}
            onResendGmail={onResendGmail}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface ToastItemProps {
  toast: ToastAlert;
  onDismiss: (id: string) => void;
  onSelectStudent?: (student: Student) => void;
  onResendGmail?: (student: Student) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({
  toast,
  onDismiss,
  onSelectStudent,
  onResendGmail,
}) => {
  const duration = toast.autoCloseDuration || 7000;

  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);
    return () => clearTimeout(timer);
  }, [toast.id, duration, onDismiss]);

  const recipientEmail =
    toast.emailRecipient ||
    toast.student?.email ||
    (toast.student ? `${toast.student.rollNo.toLowerCase()}@university.edu` : 'student@university.edu');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.15 } }}
      className="pointer-events-auto relative overflow-hidden bg-slate-900/95 backdrop-blur-xl border border-rose-500/40 shadow-2xl shadow-rose-950/40 rounded-2xl p-4 text-slate-100 font-sans"
    >
      {/* Top Header Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-400 shrink-0">
            <Mail className="w-5 h-5 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-800/80 uppercase tracking-widest flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-rose-400" />
                Gmail Alert System
              </span>
              <span className="text-[10px] font-mono text-slate-400">{toast.timestamp}</span>
            </div>
            <h4 className="text-xs font-bold text-white mt-0.5 tracking-tight flex items-center gap-1.5">
              {toast.title}
            </h4>
          </div>
        </div>

        <button
          onClick={() => onDismiss(toast.id)}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors shrink-0"
          title="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Body */}
      <div className="mt-3 text-xs text-slate-300 space-y-2">
        <p className="leading-relaxed">{toast.message}</p>

        {toast.student && (
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={toast.student.avatar}
                alt={toast.student.name}
                className="w-8 h-8 rounded-full object-cover border border-rose-500/40 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-semibold text-white truncate text-xs">{toast.student.name}</p>
                <p className="text-[10px] font-mono text-slate-400 truncate">Roll: {toast.student.rollNo}</p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-950/80 border border-rose-800/80 px-2 py-0.5 rounded-md inline-block">
                {toast.student.attendancePct}% Att.
              </span>
              <p className="text-[9px] text-amber-400 font-mono mt-0.5">&lt; 75% Risk</p>
            </div>
          </div>
        )}

        {/* Recipient Email & Delivery Confirmation */}
        <div className="flex items-center justify-between text-[11px] font-mono bg-slate-950/50 px-2.5 py-1.5 rounded-lg border border-slate-800/80">
          <span className="text-slate-400 flex items-center gap-1.5 truncate">
            <span className="text-slate-500">To:</span>
            <strong className="text-cyan-300 font-semibold truncate">{recipientEmail}</strong>
          </span>
          <span className="text-emerald-400 flex items-center gap-1 shrink-0 text-[10px]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Dispatched via Gmail
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
        {toast.student && onSelectStudent && (
          <button
            onClick={() => {
              if (toast.student) onSelectStudent(toast.student);
              onDismiss(toast.id);
            }}
            className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 hover:underline"
          >
            <span>View Student Dossier</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        )}

        {toast.student && onResendGmail && (
          <button
            onClick={() => {
              if (toast.student && onResendGmail) onResendGmail(toast.student);
            }}
            className="ml-auto text-[11px] font-semibold text-white bg-rose-600 hover:bg-rose-500 px-2.5 py-1 rounded-lg border border-rose-400/40 flex items-center gap-1 transition-all shadow-md"
          >
            <Send className="w-3 h-3" />
            <span>Resend Gmail Alert</span>
          </button>
        )}
      </div>

      {/* Bottom Progress Countdown Bar */}
      <motion.div
        initial={{ width: '100%' }}
        animate={{ width: '0%' }}
        transition={{ duration: duration / 1000, ease: 'linear' }}
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-rose-500 via-amber-500 to-cyan-400"
      />
    </motion.div>
  );
};
