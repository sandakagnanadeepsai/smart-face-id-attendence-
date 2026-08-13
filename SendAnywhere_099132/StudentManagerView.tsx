import React, { useState, useRef } from 'react';
import { Student, AttendanceRecord } from '../types';
import { 
  Users, UserPlus, Search, Download, Edit, Trash2, Eye, 
  CheckCircle2, AlertTriangle, ShieldCheck, X, Sparkles, Mail,
  Camera, Upload, Image as ImageIcon, RefreshCw, Check, UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateMockVector } from '../data/mockData';

const MALE_INDIAN_AVATARS = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
];

const FEMALE_INDIAN_AVATARS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=250',
];

interface StudentManagerViewProps {
  students: Student[];
  attendanceLogs: AttendanceRecord[];
  isGuest?: boolean;
  onRequestAdminLogin?: (actionDescription?: string) => void;
  onAddStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent?: (studentId: string) => void;
  onManualLogAttendance: (record: AttendanceRecord) => void;
  onSendGmailAlert?: (student: Student) => void;
}

export const StudentManagerView: React.FC<StudentManagerViewProps> = ({
  students,
  attendanceLogs,
  isGuest = false,
  onRequestAdminLogin,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onManualLogAttendance,
  onSendGmailAlert,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showManualLogModal, setShowManualLogModal] = useState(false);
  
  // Face Registration Modal state
  const [faceRegisteringStudent, setFaceRegisteringStudent] = useState<Student | null>(null);
  const [activeFaceTab, setActiveFaceTab] = useState<'camera' | 'upload'>('camera');
  const [selectedFaceUrl, setSelectedFaceUrl] = useState<string>('');
  const [cameraActive, setCameraActive] = useState(false);
  const [faceRegisteredSuccess, setFaceRegisteredSuccess] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // New Student Form State
  const [newRollNo, setNewRollNo] = useState('25621A4225');
  const [newName, setNewName] = useState('');
  const [newGender, setNewGender] = useState<'M' | 'F'>('M');
  const [newDepartment, setNewDepartment] = useState('Computer Science & Engineering');
  const [newEmail, setNewEmail] = useState('');
  const [newAvatar, setNewAvatar] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=250');
  const [newAttendancePct, setNewAttendancePct] = useState(85);
  const [newGpa, setNewGpa] = useState(8.2);

  // Manual Attendance Log Form
  const [logStudentId, setLogStudentId] = useState('');
  const [logSubject, setLogSubject] = useState('Linear Algebra & Vector Matrices');

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      alert('Unable to access webcam. Please ensure camera permissions are granted or use photo upload / preset avatars.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const captureCameraPhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, 300, 300);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setSelectedFaceUrl(dataUrl);
      stopCamera();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedFaceUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveRegisteredFace = () => {
    if (!faceRegisteringStudent || !selectedFaceUrl) return;

    const updatedStudent: Student = {
      ...faceRegisteringStudent,
      avatar: selectedFaceUrl,
      lastScanned: 'Face Profile Updated',
    };

    onUpdateStudent(updatedStudent);
    if (selectedStudent?.id === updatedStudent.id) {
      setSelectedStudent(updatedStudent);
    }

    stopCamera();
    setFaceRegisteredSuccess(true);
    setTimeout(() => {
      setFaceRegisteredSuccess(false);
      setFaceRegisteringStudent(null);
      setSelectedFaceUrl('');
    }, 1200);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const riskStatus = newAttendancePct < 75 ? 'At Risk' : newGpa >= 9.0 ? 'Top Performer' : 'Good Standing';
    const avatarUrl = newAvatar || (newGender === 'F' 
      ? FEMALE_INDIAN_AVATARS[Math.floor(Math.random() * FEMALE_INDIAN_AVATARS.length)]
      : MALE_INDIAN_AVATARS[Math.floor(Math.random() * MALE_INDIAN_AVATARS.length)]);

    const newStudent: Student = {
      id: 'std-' + Date.now(),
      rollNo: newRollNo || '23R23A0599',
      name: newName,
      gender: newGender,
      department: newDepartment,
      semester: 'Sem II (R23)',
      email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@institution.edu`,
      avatar: avatarUrl,
      faceVector: generateMockVector(Math.floor(Math.random() * 500)),
      attendancePct: Number(newAttendancePct),
      gpa: Number(newGpa),
      subjectScores: {
        programming: Math.round((newGpa / 10) * 75),
        linearAlgebra: Math.round((newGpa / 10) * 75),
        physics: Math.round((newGpa / 10) * 75),
        engineeringDrawing: Math.round((newGpa / 10) * 75),
        beee: Math.round((newGpa / 10) * 75),
        dataStructures: Math.round((newGpa / 10) * 75),
        computerVision: Math.round((newGpa / 10) * 75),
        cloudAnalytics: Math.round((newGpa / 10) * 75),
      },
      totalMarks: Math.round((newGpa / 10) * 375),
      totalClassesAttended: Math.round((newAttendancePct / 100) * 65),
      totalClassesHeld: 65,
      riskStatus,
      lastScanned: 'Just Registered',
    };

    onAddStudent(newStudent);
    setShowAddModal(false);
    setNewName('');
  };

  const handleExportCSV = () => {
    const headers = ['Roll No', 'Name', 'Department', 'Semester', 'Attendance %', 'GPA', 'Status', 'Last Scanned'];
    const rows = students.map((s) => [
      s.rollNo,
      `"${s.name}"`,
      `"${s.department}"`,
      s.semester,
      s.attendancePct,
      s.gpa,
      s.riskStatus,
      `"${s.lastScanned || 'N/A'}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Smart_Attendance_Report_R23_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleManualSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === logStudentId) || students[0];
    const newRecord: AttendanceRecord = {
      id: 'log-' + Date.now(),
      studentId: st.id,
      studentName: st.name,
      rollNo: st.rollNo,
      timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subject: logSubject,
      matchConfidence: 100,
      faceVectorDistance: 0.0,
      status: 'Present',
      method: 'Manual Log',
    };

    onManualLogAttendance(newRecord);
    setShowManualLogModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Guest Mode Info Banner */}
      {isGuest && (
        <div className="p-4 rounded-2xl bg-cyan-950/70 border border-cyan-500/30 text-cyan-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>Guest Mode Active (Read-Only):</strong> You can search and view student profiles, marks, and ask questions to the AI Assistant. Signing in as Admin is required to add, edit, delete students or log attendance.
            </span>
          </div>
          <button
            onClick={() => onRequestAdminLogin?.('Access Admin Privileges in Student Directory')}
            className="px-3.5 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold rounded-xl text-xs shrink-0 transition-all shadow-md shadow-cyan-500/20"
          >
            Sign In as Admin
          </button>
        </div>
      )}

      {/* Top Banner & Action Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent mt-1">
            Student Profiles & Attendance Registry
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl font-medium">
            Manage student metadata, log manual attendance, and download batch attendance reports.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold tracking-wide shadow-md shadow-emerald-600/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>EXPORT CSV</span>
          </button>

          <button
            onClick={() => isGuest ? onRequestAdminLogin?.('Log Manual Attendance') : setShowManualLogModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-950 hover:bg-slate-900 text-slate-200 border border-slate-800 rounded-xl text-xs font-bold tracking-wide transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>MANUAL LOG</span>
          </button>

          <button
            onClick={() => isGuest ? onRequestAdminLogin?.('Add New Student Profile') : setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold tracking-wide shadow-md shadow-cyan-600/20 transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>ADD STUDENT</span>
          </button>
        </div>
      </div>

      {/* Search & Student Cards Grid */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search student by name, roll no, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelectedStudent(s)}
              className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl hover:border-indigo-500/50 transition-all cursor-pointer space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative group/avatar">
                    <img
                      src={s.avatar}
                      alt={s.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-slate-700 group-hover:border-indigo-500 transition-colors"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isGuest) {
                          onRequestAdminLogin?.('Register or Update Student Face Photo');
                        } else {
                          setFaceRegisteringStudent(s);
                          setSelectedFaceUrl(s.avatar);
                        }
                      }}
                      className="absolute -bottom-1 -right-1 p-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full border border-slate-900 shadow-md transition-transform hover:scale-110 opacity-90 group-hover/avatar:opacity-100"
                      title="Register/Update Face Photo"
                    >
                      <Camera className="w-3 h-3" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                      {s.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-400">{s.rollNo}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    s.riskStatus === 'At Risk'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : s.riskStatus === 'Top Performer'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                  }`}
                >
                  {s.riskStatus}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Attendance</span>
                  <span className="text-xs font-extrabold text-white">{s.attendancePct}%</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">GPA Score</span>
                  <span className="text-xs font-extrabold text-purple-300">{s.gpa}/10</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Total Marks</span>
                  <span className="text-xs font-extrabold text-cyan-300">{s.totalMarks || Math.round((s.gpa / 10) * 375)}/375</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/40">
                <span className="text-[10px] text-indigo-400 font-semibold">
                  View Full Profile →
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isGuest) {
                      onRequestAdminLogin?.('Delete Student Profile');
                    } else {
                      setStudentToDelete(s);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-rose-100 border border-rose-800/80 transition-all shadow-sm"
                  title="Delete Registered Student Profile"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-xl w-full rounded-2xl p-6 text-slate-200 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedStudent(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="relative group">
                  <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500 shadow-md" />
                  <button 
                    onClick={() => {
                      setFaceRegisteringStudent(selectedStudent);
                      setSelectedFaceUrl(selectedStudent.avatar);
                    }}
                    className="absolute -bottom-1 -right-1 bg-indigo-600 hover:bg-indigo-500 text-white p-1.5 rounded-full border border-slate-900 shadow-lg text-[10px] transition-transform hover:scale-110"
                    title="Register / Change Face Photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">{selectedStudent.rollNo} • {selectedStudent.department}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300">
                      {selectedStudent.semester}
                    </span>
                    <button
                      onClick={() => {
                        setFaceRegisteringStudent(selectedStudent);
                        setSelectedFaceUrl(selectedStudent.avatar);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60 transition-all shadow-sm"
                    >
                      <Camera className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Register Face Photo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Subject Breakdown & Marksheet */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">R23 Mid-Exam & Test Marksheet (Out of 75 per Subject):</h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-extrabold text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/40">
                    Total: {selectedStudent.totalMarks || Math.round((selectedStudent.gpa / 10) * 375)} / 375
                  </span>
                  <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/40">
                    Grade: {selectedStudent.overallGrade || 'A'} ({selectedStudent.percentage ? `${selectedStudent.percentage}%` : `${(selectedStudent.gpa * 10).toFixed(1)}%`})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">LA&C (Linear Alg):</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-bold text-indigo-300 text-sm">
                      {selectedStudent.subjectScores.linearAlgebra || 0} <span className="text-[10px] text-slate-500 font-normal">/ 75</span>
                    </span>
                    {selectedStudent.componentScores?.lac && (
                      <span className="text-[10px] text-slate-500 font-mono">Comp: {selectedStudent.componentScores.lac}/30</span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">Engineering Physics:</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-bold text-sky-300 text-sm">
                      {selectedStudent.subjectScores.physics || 0} <span className="text-[10px] text-slate-500 font-normal">/ 75</span>
                    </span>
                    {selectedStudent.componentScores?.physics && (
                      <span className="text-[10px] text-slate-500 font-mono">Comp: {selectedStudent.componentScores.physics}/30</span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">IP (Python Prog):</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-bold text-cyan-300 text-sm">
                      {selectedStudent.subjectScores.programming || 0} <span className="text-[10px] text-slate-500 font-normal">/ 75</span>
                    </span>
                    {selectedStudent.componentScores?.ip && (
                      <span className="text-[10px] text-slate-500 font-mono">Comp: {selectedStudent.componentScores.ip}/30</span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">Engineering Drawing:</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-bold text-purple-300 text-sm">
                      {(selectedStudent.subjectScores.engineeringDrawing || selectedStudent.subjectScores.computerVision || 0)} <span className="text-[10px] text-slate-500 font-normal">/ 75</span>
                    </span>
                    {selectedStudent.componentScores?.ed && (
                      <span className="text-[10px] text-slate-500 font-mono">Comp: {selectedStudent.componentScores.ed}/30</span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">BEEE (Elec Eng):</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-bold text-amber-300 text-sm">
                      {(selectedStudent.subjectScores.beee || selectedStudent.subjectScores.cloudAnalytics || 0)} <span className="text-[10px] text-slate-500 font-normal">/ 75</span>
                    </span>
                    {selectedStudent.componentScores?.beee && (
                      <span className="text-[10px] text-slate-500 font-mono">Comp: {selectedStudent.componentScores.beee}/30</span>
                    )}
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">Attendance Score:</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className={`font-bold text-sm ${selectedStudent.attendancePct >= 75 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {selectedStudent.attendancePct}%
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{selectedStudent.totalClassesAttended}/{selectedStudent.totalClassesHeld}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setStudentToDelete(selectedStudent);
                  setSelectedStudent(null);
                }}
                className="px-3 py-2 bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-700/80 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Student Profile</span>
              </button>

              <button
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {studentToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-rose-500/40 max-w-md w-full rounded-2xl p-6 text-slate-200 space-y-4 shadow-2xl relative">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl shrink-0">
                <AlertTriangle className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Delete Student Profile?</h3>
                <p className="text-xs text-slate-400">This action cannot be undone.</p>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center gap-3">
              <img src={studentToDelete.avatar} alt={studentToDelete.name} className="w-12 h-12 rounded-full object-cover border border-slate-700 shrink-0" />
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-white truncate">{studentToDelete.name}</h4>
                <p className="text-xs text-slate-400 font-mono truncate">{studentToDelete.rollNo} • {studentToDelete.department}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete <strong className="text-rose-300">{studentToDelete.name}</strong> from the registered student database? Their profile photo, biometric face vectors, and attendance records will be removed.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStudentToDelete(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeleteStudent) {
                    onDeleteStudent(studentToDelete.id);
                  }
                  setStudentToDelete(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-rose-600/30 flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Confirm Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <form onSubmit={handleCreateStudent} className="bg-slate-900 border border-slate-700 max-w-md w-full rounded-2xl p-6 text-slate-200 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-400" /> Register New Student
              </h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Student Full Name:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Gender:</label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as 'M' | 'F')}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Roll Number:</label>
                  <input
                    type="text"
                    value={newRollNo}
                    onChange={(e) => setNewRollNo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Department:</label>
                  <select
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    <option value="Computer Science & Engineering">CSE</option>
                    <option value="Data Science & AI">Data Science & AI</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Initial Attendance %:</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newAttendancePct}
                    onChange={(e) => setNewAttendancePct(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">GPA Score (Out of 10):</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={newGpa}
                    onChange={(e) => setNewGpa(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30"
              >
                Register Student
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Manual Attendance Log Modal */}
      {showManualLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <form onSubmit={handleManualSubmitLog} className="bg-slate-900 border border-slate-700 max-w-md w-full rounded-2xl p-6 text-slate-200 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Log Attendance Record
              </h3>
              <button type="button" onClick={() => setShowManualLogModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Select Student:</label>
                <select
                  value={logStudentId}
                  onChange={(e) => setLogStudentId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.rollNo})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Subject Session:</label>
                <select
                  value={logSubject}
                  onChange={(e) => setLogSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                >
                  <option value="Linear Algebra & Vector Matrices">Linear Algebra & Vector Matrices</option>
                  <option value="Programming Essentials (Python)">Programming Essentials (Python)</option>
                  <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                  <option value="Computer Vision & Face Embeddings">Computer Vision & Face Embeddings</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowManualLogModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/30"
              >
                Submit Record
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Face Profile Registration Modal */}
      {faceRegisteringStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-lg w-full rounded-2xl p-6 text-slate-200 space-y-5 shadow-2xl relative">
            <button
              onClick={() => {
                stopCamera();
                setFaceRegisteringStudent(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Camera className="w-5 h-5 text-cyan-400" />
                <span>Register Face Photo: {faceRegisteringStudent.name}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Register a distinct face photo for biometric facial verification. This photo will belong strictly to {faceRegisteringStudent.name} ({faceRegisteringStudent.rollNo}).
              </p>
            </div>

            {/* Mode Selection Tabs */}
            <div className="flex items-center gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setActiveFaceTab('camera'); startCamera(); }}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${activeFaceTab === 'camera' ? 'bg-indigo-600 text-white font-bold shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Webcam Snap</span>
              </button>

              <button
                type="button"
                onClick={() => { stopCamera(); setActiveFaceTab('upload'); }}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${activeFaceTab === 'upload' ? 'bg-indigo-600 text-white font-bold shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload File</span>
              </button>
            </div>

            {/* Camera Tab */}
            {activeFaceTab === 'camera' && (
              <div className="space-y-3 text-center">
                <div className="relative w-44 h-44 mx-auto rounded-2xl overflow-hidden bg-slate-950 border-2 border-indigo-500/50 flex items-center justify-center shadow-xl">
                  <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                  <div className="absolute inset-0 border-2 border-dashed border-cyan-400/60 rounded-full m-3 pointer-events-none animate-pulse flex items-center justify-center">
                    <span className="text-[9px] text-cyan-300 font-mono bg-slate-950/80 px-2 py-0.5 rounded">FACIAL ALIGNMENT</span>
                  </div>
                </div>
                <div className="flex justify-center gap-2">
                  {!cameraActive ? (
                    <button
                      type="button"
                      onClick={startCamera}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4" /> Start Live Camera
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={captureCameraPhoto}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"
                    >
                      <Camera className="w-4 h-4" /> Snap & Register Face
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Upload Tab */}
            {activeFaceTab === 'upload' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-300">Choose Image File from Computer:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500"
                />
              </div>
            )}

            {/* Selected Face Preview */}
            {selectedFaceUrl && (
              <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <img src={selectedFaceUrl} alt="Selected Face" className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400" />
                <div className="text-xs">
                  <span className="font-bold text-cyan-300 block">Biometric Face Vector Ready</span>
                  <span className="text-[10px] text-slate-400">Saving will strictly bind this face image to {faceRegisteringStudent.name}.</span>
                </div>
              </div>
            )}

            {faceRegisteredSuccess && (
              <div className="p-3 bg-emerald-950/90 border border-emerald-500/80 rounded-xl text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 animate-bounce">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Face registered specifically for {faceRegisteringStudent.name}!</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setFaceRegisteringStudent(null);
                }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!selectedFaceUrl}
                onClick={handleSaveRegisteredFace}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-cyan-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Save Registered Face</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
