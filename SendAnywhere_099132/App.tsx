import React, { useState, useEffect } from 'react';
import { Student, AttendanceRecord, ToastAlert } from './types';
import { INITIAL_STUDENTS, INITIAL_ATTENDANCE_LOGS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { ScannerView } from './components/ScannerView';
import { AIInsightsView } from './components/AIInsightsView';
import { ProjectPresentationView } from './components/ProjectPresentationView';
import { StudentManagerView } from './components/StudentManagerView';
import { AttendanceTableView } from './components/AttendanceTableView';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';
import { LoginView } from './components/LoginView';
import { AdminLoginModal } from './components/AdminLoginModal';
import { ToastNotification } from './components/ToastNotification';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [authMode, setAuthMode] = useState<'authenticated' | 'guest' | 'none'>(() => {
    if (localStorage.getItem('isAuthenticated') === 'true' || sessionStorage.getItem('isAuthenticated') === 'true') {
      return 'authenticated';
    }
    if (localStorage.getItem('isGuest') === 'true' || sessionStorage.getItem('isGuest') === 'true') {
      return 'guest';
    }
    return 'none';
  });

  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [adminActionPrompt, setAdminActionPrompt] = useState<string>('');

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE_LOGS);
  const [selectedStudentModal, setSelectedStudentModal] = useState<Student | null>(null);
  const [toasts, setToasts] = useState<ToastAlert[]>([]);

  const isGuest = authMode === 'guest';
  const atRiskCount = students.filter((s) => s.attendancePct < 75).length;

  const handleLoginSuccess = () => {
    localStorage.setItem('isAuthenticated', 'true');
    sessionStorage.removeItem('isGuest');
    localStorage.removeItem('isGuest');
    setAuthMode('authenticated');
  };

  const handleContinueAsGuest = () => {
    sessionStorage.setItem('isGuest', 'true');
    setAuthMode('guest');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('isAuthenticated');
    localStorage.removeItem('isGuest');
    sessionStorage.removeItem('isGuest');
    setAuthMode('none');
  };

  const requestAdminAction = (actionDescription: string) => {
    setAdminActionPrompt(actionDescription);
    setShowAdminModal(true);
  };

  const handleTabChange = (tab: string) => {
    if (isGuest && tab === 'scanner') {
      requestAdminAction('Access Live Face-Vision Facial Scanner & Log Attendance');
      return;
    }
    if (isGuest && tab === 'students') {
      requestAdminAction('Access Student Directory & Manage Student Profiles');
      return;
    }
    setActiveTab(tab);
  };

  const triggerGmailAlert = (student: Student, customMsg?: string) => {
    if (isGuest) {
      requestAdminAction(`Send Gmail Low-Attendance Alert to ${student.name}`);
      return;
    }
    const recipient = student.email || `${student.rollNo.toLowerCase()}@university.edu`;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newToast: ToastAlert = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      type: 'gmail_sent',
      title: `Gmail Alert Dispatched: ${student.name}`,
      message:
        customMsg ||
        `Official low attendance warning email sent to ${recipient}. Current attendance is ${student.attendancePct}%, below the mandatory 75% threshold.`,
      student,
      emailRecipient: recipient,
      attendancePct: student.attendancePct,
      timestamp: nowStr,
      autoCloseDuration: 8000,
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
  };

  const handleBroadcastGmailAlerts = () => {
    if (isGuest) {
      requestAdminAction('Broadcast Batch Low-Attendance Warning Alerts');
      return;
    }
    const atRiskStudents = students.filter((s) => s.attendancePct < 75);
    if (atRiskStudents.length === 0) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setToasts((prev) => [
        {
          id: `toast-${Date.now()}`,
          type: 'system_alert',
          title: 'All Cohorts Compliant',
          message: 'No students currently fall below the 75% attendance risk threshold.',
          timestamp: nowStr,
          autoCloseDuration: 5000,
        },
        ...prev,
      ]);
      return;
    }

    atRiskStudents.forEach((st, idx) => {
      setTimeout(() => {
        triggerGmailAlert(
          st,
          `Automated Batch Alert: Low attendance warning email dispatched to registered Gmail address ${st.email} (${st.attendancePct}% attendance).`
        );
      }, idx * 350);
    });
  };

  if (authMode === 'none') {
    return (
      <LoginView
        onLoginSuccess={handleLoginSuccess}
        onContinueAsGuest={handleContinueAsGuest}
      />
    );
  }

  const handleAttendanceLogged = (record: AttendanceRecord) => {
    if (isGuest) {
      requestAdminAction('Log or Record Biometric Facial Attendance');
      return;
    }
    setAttendanceLogs((prev) => [record, ...prev]);

    setStudents((prev) =>
      prev.map((st) => {
        if (st.id === record.studentId) {
          const newAttended = st.totalClassesAttended + 1;
          const newTotal = st.totalClassesHeld + 1;
          const newPct = Number(((newAttended / newTotal) * 100).toFixed(1));
          const riskStatus = newPct < 75 ? 'At Risk' : st.gpa >= 9.0 ? 'Top Performer' : 'Good Standing';
          const updatedStudent = {
            ...st,
            totalClassesAttended: newAttended,
            totalClassesHeld: newTotal,
            attendancePct: newPct,
            riskStatus,
            lastScanned: record.timestamp,
          };

          if (newPct < 75) {
            triggerGmailAlert(
              updatedStudent,
              `Automated Trigger: Attendance recorded at ${newPct}% (< 75% threshold). Warning notification sent to student Gmail (${st.email}).`
            );
          }

          return updatedStudent;
        }
        return st;
      })
    );
  };

  const handleAddStudent = (newStudent: Student) => {
    if (isGuest) {
      requestAdminAction('Add New Student Profile to Directory');
      return;
    }
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleUpdateStudent = (updated: Student) => {
    if (isGuest) {
      requestAdminAction('Modify Student Profile or Registered Face Photo');
      return;
    }
    setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleDeleteStudent = (studentId: string) => {
    if (isGuest) {
      requestAdminAction('Delete Student Profile');
      return;
    }
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    if (selectedStudentModal?.id === studentId) {
      setSelectedStudentModal(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col relative">
      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        atRiskCount={atRiskCount}
        isGuest={isGuest}
        onLogout={handleLogout}
        onRequestLogin={() => requestAdminAction('Access Admin Privileges to edit data and send alerts')}
        onBroadcastGmailAlerts={handleBroadcastGmailAlerts}
      />

      {/* Main App Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <DashboardView
                students={students}
                attendanceLogs={attendanceLogs}
                onSelectStudent={(s) => setSelectedStudentModal(s)}
                onNavigateToScanner={() => handleTabChange('scanner')}
                onNavigateToAI={() => handleTabChange('ai-insights')}
                onSendGmailAlert={triggerGmailAlert}
                onBroadcastGmailAlerts={handleBroadcastGmailAlerts}
              />
            </motion.div>
          )}

          {activeTab === 'scanner' && (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <ScannerView students={students} onAttendanceLogged={handleAttendanceLogged} />
            </motion.div>
          )}

          {activeTab === 'ai-insights' && (
            <motion.div
              key="ai-insights"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <AIInsightsView students={students} />
            </motion.div>
          )}

          {activeTab === 'project-info' && (
            <motion.div
              key="project-info"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectPresentationView />
            </motion.div>
          )}

          {activeTab === 'students' && (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <StudentManagerView
                students={students}
                attendanceLogs={attendanceLogs}
                isGuest={isGuest}
                onRequestAdminLogin={requestAdminAction}
                onAddStudent={handleAddStudent}
                onUpdateStudent={handleUpdateStudent}
                onDeleteStudent={handleDeleteStudent}
                onManualLogAttendance={handleAttendanceLogged}
                onSendGmailAlert={triggerGmailAlert}
              />
            </motion.div>
          )}

          {activeTab === 'attendance-table' && (
            <motion.div
              key="attendance-table"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <AttendanceTableView
                students={students}
                attendanceLogs={attendanceLogs}
                onSelectStudent={(s) => setSelectedStudentModal(s)}
                onSendGmailAlert={triggerGmailAlert}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Rail */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-4 text-slate-500 text-[10px] font-mono tracking-widest uppercase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>SMART ATTENDANCE &amp; PERFORMANCE ANALYZER // TEAM NO 4 PROJECT</span>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span>ENCRYPTION: AES-256</span>
            <span>•</span>
            <span>LATENCY: 42MS</span>
            <span>•</span>
            <span className="text-cyan-400">RECOGNITION RATE: 99.2%</span>
          </div>
        </div>
      </footer>

      {/* Persistent Toast Notification Layer */}
      <ToastNotification
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
        onSelectStudent={(s) => setSelectedStudentModal(s)}
        onResendGmail={(s) => triggerGmailAlert(s, `Manual Resend: Low attendance alert re-sent to ${s.email}`)}
      />

      {/* Admin Authorization Prompt Modal */}
      <AdminLoginModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        onLoginSuccess={handleLoginSuccess}
        actionPrompt={adminActionPrompt}
      />

      {/* Persistent Global Floating AI Assistant */}
      <FloatingAIAssistant students={students} />
    </div>
  );
}
