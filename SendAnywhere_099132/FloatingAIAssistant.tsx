import React, { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, Send, RefreshCw, X, ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types';

interface FloatingAIAssistantProps {
  students: Student[];
}

function cleanResponseText(text: string): string {
  if (!text) return '';
  return text
    .replace(/#+/g, '')
    .replace(/\*+/g, '')
    .trim();
}

export const FloatingAIAssistant: React.FC<FloatingAIAssistantProps> = ({ students }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatQuestion, setChatQuestion] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'gemini'; text: string; latencyMs?: number }>>([
    {
      sender: 'gemini',
      text: 'Hello! I am your Low-Latency AI Assistant powered by gemini-3.1-flash-lite. Ask me anything for instant, ultra low-latency responses on attendance patterns, student performance risks, or academic interventions!',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isOpen]);

  const handleSendQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuestion.trim() || chatLoading) return;

    const userText = chatQuestion;
    setChatQuestion('');
    setChatHistory((prev) => [...prev, { sender: 'user', text: userText }]);
    setChatLoading(true);

    const startTime = Date.now();
    try {
      const avgAtt = Number(
        (students.reduce((acc, s) => acc + s.attendancePct, 0) / (students.length || 1)).toFixed(1)
      );
      const avgGPA = Number(
        (students.reduce((acc, s) => acc + s.gpa, 0) / (students.length || 1)).toFixed(2)
      );
      const atRisk = students.filter((s) => s.attendancePct < 75).length;

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userText,
          classStats: { totalStudents: students.length, avgAttendance: avgAtt, avgGPA, atRiskCount: atRisk },
          students: students.map((s) => ({
            rollNo: s.rollNo,
            name: s.name,
            attendancePct: s.attendancePct,
            gpa: s.gpa,
            percentage: s.percentage ?? Number((s.gpa * 10).toFixed(1)),
            overallGrade: s.overallGrade,
            riskStatus: s.riskStatus,
            department: s.department,
            subjectScores: s.subjectScores,
          })),
        }),
      });

      const data = await res.json();
      const elapsed = data.latencyMs || (Date.now() - startTime);

      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'gemini',
          text: cleanResponseText(data.answer) || 'No response generated.',
          latencyMs: elapsed,
        },
      ]);
    } catch (err) {
      // Dynamic fallback for client side network errors
      const q = userText.toLowerCase();
      let fallbackText = `Regarding "${userText}": Current cohort average attendance is ${Number((students.reduce((acc, s) => acc + s.attendancePct, 0) / (students.length || 1)).toFixed(1))}%. Regular lab attendance directly supports performance in Linear Algebra and Data Structures.`;

      if (q.includes('risk') || q.includes('at risk') || q.includes('failing') || q.includes('low attendance')) {
        const atRiskList = students.filter((s) => s.attendancePct < 75 || s.riskStatus === 'At Risk');
        if (atRiskList.length === 0) {
          fallbackText = "Great news! Currently, all students maintain an attendance percentage above the required 75% threshold.";
        } else {
          fallbackText = `Currently ${atRiskList.length} student(s) are flagged as At-Risk (<75% attendance threshold):\n\n` + 
            atRiskList.map((s, idx) => {
              const acadPct = s.percentage !== undefined && s.percentage !== null
                ? `${s.percentage}%`
                : `${(s.gpa * 10).toFixed(1)}%`;
              return `${idx + 1}. Student Name: ${s.name}\n   - Roll No: ${s.rollNo}\n   - Attendance Percentage: ${s.attendancePct}%\n   - Academic Percentage: ${acadPct}`;
            }).join('\n\n');
        }
      } else if (q.includes('top') || q.includes('best') || q.includes('topper') || q.includes('high performer') || q.includes('highest')) {
        const topList = [...students]
          .sort((a, b) => (b.gpa || 0) - (a.gpa || 0) || b.attendancePct - a.attendancePct)
          .slice(0, 10);
        fallbackText = `Top Students:\n\n` +
          topList.map((s, idx) => {
            const pct = s.percentage !== undefined && s.percentage !== null ? `${s.percentage}%` : `${((s.gpa || 0) * 10).toFixed(1)}%`;
            return `${idx + 1}. ${s.name} - GPA: ${s.gpa} (${pct})`;
          }).join('\n');
      } else if (q.includes('improve') || q.includes('strategy') || q.includes('how to') || q.includes('boost') || q.includes('action')) {
        fallbackText = `Comprehensive Strategy Plan to Improve Student Attendance and Academic Performance:

1. Early Warning System and Proactive Alerts
   - 78% Threshold Buffer: Send automated SMS/Email alerts when attendance drops to 78% (before reaching the 75% risk level).
   - Real-Time Facial Scanner Logging: Live camera vector verification prevents proxy entries and sends instant notifications.

2. Targeted Remedial and Peer Learning Programs
   - Focused Subject Tutorials: Conduct weekly small-group remedial workshops on Linear Algebra and Data Structures for at-risk students.
   - High-Performer Peer Mentorship: Pair students with >85% attendance with at-risk peers for lab preparation.

3. Assessment Weightage and Recovery Mechanisms
   - Internal Lab Component Integration: Allocate 5% to 10% of internal marks directly to verified attendance.
   - Attendance Recovery Assignments: Allow students with valid medical leave to complete extra coding tasks to recover up to 5% attendance.

4. Parent-Counselor Collaboration
   - 1-on-1 Academic Counseling: Schedule mandatory bi-weekly counseling with faculty advisors.
   - Transparent Parent Portal: Weekly automated reports sent to parents for students under 70% attendance.

5. Interactive Classroom and Lab Engagement
   - Active Learning Modules: Incorporate live polling, hands-on lab challenges, and active discussions.
   - Schedule Optimization: Avoid scheduling heavy theoretical lectures consecutively on Friday mornings.`;
      }

      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'gemini',
          text: cleanResponseText(fallbackText),
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handlePromptClick = (prompt: string) => {
    setChatQuestion(prompt);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Floating Chat Box Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mb-3 w-[350px] sm:w-[400px] h-[480px] bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/80 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    Low-Latency AI Assistant
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-amber-300 font-mono flex items-center gap-1">
                    <span>⚡ gemini-3.1-flash-lite engine</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <span className="text-[9px] font-mono font-bold text-amber-300 bg-amber-950/80 border border-amber-800/80 px-2 py-0.5 rounded uppercase mr-1">
                  ⚡ LOW-LATENCY
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'gemini' && (
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 text-[10px] font-bold shrink-0 font-mono mt-0.5">
                      ⚡
                    </div>
                  )}
                  <div className="flex flex-col gap-1 max-w-[85%]">
                    <div
                      className={`p-3 rounded-2xl whitespace-pre-wrap ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-md'
                          : 'bg-slate-950/90 text-slate-200 border border-slate-800 rounded-bl-none shadow-inner'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.sender === 'gemini' && msg.latencyMs !== undefined && (
                      <span className="text-[9px] font-mono text-amber-400/90 px-1 flex items-center gap-1">
                        <span>⚡ Response Time: {msg.latencyMs}ms</span>
                        <span>•</span>
                        <span>gemini-3.1-flash-lite</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="flex gap-2 text-slate-400 text-xs items-center font-mono py-1">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 text-[10px] font-bold shrink-0">
                    ⚡
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-amber-300">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                    <span>Processing with gemini-3.1-flash-lite...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-3 py-1.5 bg-slate-950/60 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 text-[10px]">
              <span className="text-slate-500 font-mono uppercase shrink-0">Prompts:</span>
              <button
                type="button"
                onClick={() => handlePromptClick('Which students are at risk?')}
                className="px-2 py-0.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 whitespace-nowrap transition-colors border border-slate-700/50"
              >
                At-risk students
              </button>
              <button
                type="button"
                onClick={() => handlePromptClick('How to improve attendance?')}
                className="px-2 py-0.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 whitespace-nowrap transition-colors border border-slate-700/50"
              >
                Improve attendance
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendQuestion} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2 shrink-0">
              <input
                type="text"
                placeholder="Ask AI Assistant about class performance..."
                value={chatQuestion}
                onChange={(e) => setChatQuestion(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatQuestion.trim()}
                className="px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl transition-all disabled:opacity-50 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-600/20"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Floating AI Symbol / Button at Bottom Right */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-full shadow-2xl shadow-cyan-500/30 border border-cyan-400/40 transition-all"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400"></span>
        </span>
        <Bot className="w-5 h-5 text-white" />
        <span className="text-xs font-bold tracking-wide hidden sm:inline-block">AI Assistant</span>

        {/* Pulse glow background */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-75 transition duration-300 -z-10"></div>
      </motion.button>
    </div>
  );
};
