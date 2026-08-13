import React, { useState, useMemo } from 'react';
import { Student, AttendanceRecord } from '../types';
import { 
  FileSpreadsheet, Search, ArrowUpDown, Eye, Printer, AlertTriangle, 
  CheckCircle2, Users, TrendingUp, X, Sparkles, BookOpen, ShieldCheck, Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AttendanceTableViewProps {
  students: Student[];
  attendanceLogs: AttendanceRecord[];
  onSelectStudent?: (student: Student) => void;
  onSendGmailAlert?: (student: Student) => void;
}

export const AttendanceTableView: React.FC<AttendanceTableViewProps> = ({
  students,
  attendanceLogs,
  onSelectStudent,
  onSendGmailAlert,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'At Risk' | 'Good Standing' | 'Top Performer'>('All');
  const [sortField, setSortField] = useState<'attendancePct' | 'gpa' | 'name'>('attendancePct');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [inspectStudent, setInspectStudent] = useState<Student | null>(null);

  // Compute key summary metrics for table header
  const totalStudents = students.length;
  const avgAttendance = useMemo(() => {
    if (!students.length) return 0;
    const total = students.reduce((sum, s) => sum + s.attendancePct, 0);
    return Number((total / students.length).toFixed(1));
  }, [students]);

  const atRiskCount = useMemo(() => {
    return students.filter((s) => s.attendancePct < 75).length;
  }, [students]);

  const topPerformersCount = useMemo(() => {
    return students.filter((s) => s.riskStatus === 'Top Performer' || s.gpa >= 9.0).length;
  }, [students]);

  // Filter & Sort Students
  const filteredStudents = useMemo(() => {
    return students
      .filter((s) => {
        const matchesSearch =
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.department.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || s.riskStatus === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        let valA: any = a[sortField];
        let valB: any = b[sortField];
        if (typeof valA === 'string') {
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
  }, [students, searchTerm, statusFilter, sortField, sortOrder]);

  const toggleSort = (field: 'attendancePct' | 'gpa' | 'name') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleRowClick = (student: Student) => {
    setInspectStudent(student);
    if (onSelectStudent) {
      onSelectStudent(student);
    }
  };

  // CSV Exporter for Teacher Records
  const handleExportCSV = () => {
    const headers = [
      'Roll No',
      'Student Name',
      'Gender',
      'Department',
      'Semester',
      'Attendance %',
      'Classes Attended',
      'Total Classes',
      'LA&C (Test)',
      'Physics (Test)',
      'IP / Prog (Test)',
      'ED (Test)',
      'BEEE (Test)',
      'Total Marks (375)',
      'Percentage %',
      'Overall Grade',
      'GPA',
      'Risk Status'
    ];

    const rows = filteredStudents.map((s) => [
      `"${s.rollNo}"`,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.gender || 'M'}"`,
      `"${s.department}"`,
      `"${s.semester}"`,
      `${s.attendancePct}%`,
      s.totalClassesAttended,
      s.totalClassesHeld,
      s.subjectScores.linearAlgebra || 0,
      s.subjectScores.physics || 0,
      s.subjectScores.programming || 0,
      s.subjectScores.engineeringDrawing || 0,
      s.subjectScores.beee || 0,
      s.totalMarks || Math.round((s.gpa / 10) * 375),
      `${s.percentage || (s.gpa * 10).toFixed(1)}%`,
      `"${s.overallGrade || (s.gpa >= 8.5 ? 'A+' : s.gpa >= 7.5 ? 'A' : s.gpa >= 6 ? 'B' : 'C')}"`,
      s.gpa,
      `"${s.riskStatus}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Student_Attendance_And_Performance_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // PDF Exporter / Printable Teacher Record
  const handleExportPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const dateStr = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const studentRows = filteredStudents
      .map(
        (s, idx) => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 6px; font-size: 10px; text-align: center;">${idx + 1}</td>
        <td style="padding: 6px; font-size: 10px; font-weight: bold; font-family: monospace;">${s.rollNo}</td>
        <td style="padding: 6px; font-size: 10px; font-weight: 600;">${s.name}</td>
        <td style="padding: 6px; font-size: 10px;">${s.department}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center; font-weight: bold; color: ${
          s.attendancePct < 75 ? '#e11d48' : '#059669'
        };">${s.attendancePct}%</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${s.subjectScores.linearAlgebra || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${s.subjectScores.physics || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${s.subjectScores.programming || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${s.subjectScores.engineeringDrawing || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${s.subjectScores.beee || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center; font-weight: bold;">${s.totalMarks || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center; font-weight: bold; color: #0284c7;">${s.percentage ? `${s.percentage}%` : `${(s.gpa * 10).toFixed(1)}%`}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center; font-weight: 800;">${s.overallGrade || '-'}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;"><span style="padding: 2px 6px; border-radius: 9999px; font-size: 9px; font-weight: bold; background-color: ${
          s.riskStatus === 'At Risk'
            ? '#ffe4e6; color: #be123c;'
            : s.riskStatus === 'Top Performer'
            ? '#d1fae5; color: #047857;'
            : '#e0e7ff; color: #3730a3;'
        }">${s.riskStatus}</span></td>
      </tr>
    `
      )
      .join('');

    const recentLogsRows = attendanceLogs
      .slice(0, 15)
      .map(
        (log) => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 6px; font-size: 10px; font-family: monospace;">${log.timestamp}</td>
        <td style="padding: 6px; font-size: 10px; font-weight: bold; font-family: monospace;">${log.rollNo}</td>
        <td style="padding: 6px; font-size: 10px;">${log.studentName}</td>
        <td style="padding: 6px; font-size: 10px;">${log.subject}</td>
        <td style="padding: 6px; font-size: 10px; text-align: center;">${log.matchConfidence}%</td>
        <td style="padding: 6px; font-size: 10px; text-align: center; font-weight: bold; color: #059669;">${log.status}</td>
      </tr>
    `
      )
      .join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Student Attendance & Academic Marksheet Record - ${dateStr}</title>
          <style>
            body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; margin: 25px; color: #0f172a; background: #fff; }
            .header { border-bottom: 3px solid #0284c7; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
            .title { font-size: 18px; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.5px; }
            .subtitle { font-size: 11px; color: #64748b; margin-top: 3px; }
            .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; background: #f8fafc; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 16px; }
            .meta-label { font-weight: 700; color: #64748b; text-transform: uppercase; font-size: 8.5px; letter-spacing: 0.5px; }
            .meta-val { font-weight: 800; color: #0f172a; font-size: 15px; margin-top: 2px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th { background: #0f172a; color: #fff; text-align: center; padding: 6px 4px; font-size: 9px; text-transform: uppercase; letter-spacing: 0.4px; }
            th.left { text-align: left; }
            .section-title { font-size: 12px; font-weight: 800; color: #0284c7; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
            .signature-box { border-top: 1.5px solid #0f172a; width: 220px; text-align: center; padding-top: 4px; margin-top: 40px; font-weight: 700; font-size: 10px; }
            @media print {
              body { margin: 10px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom: 15px; text-align: right;">
            <button onclick="window.print()" style="background: #0284c7; color: white; border: none; padding: 8px 20px; font-weight: bold; border-radius: 6px; cursor: pointer; font-size: 12px; box-shadow: 0 4px 12px rgba(2,132,199,0.3);">🖨️ Print / Save PDF Report</button>
          </div>
          <div class="header">
            <div>
              <h1 class="title">SMART ATTENDANCE & ACADEMIC AUDIT REPORT</h1>
              <p class="subtitle">Official Class Roster, Subject Component Scores & Attendance Matrix</p>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 10px; font-weight: 800; color: #0284c7;">FACULTY / TEACHER OFFICIAL RECORD</div>
              <div style="font-size: 10px; color: #64748b;">${dateStr}</div>
            </div>
          </div>

          <div class="meta-grid">
            <div>
              <div class="meta-label">Total Enrolled</div>
              <div class="meta-val">${totalStudents} Students</div>
            </div>
            <div>
              <div class="meta-label">Average Attendance</div>
              <div class="meta-val">${avgAttendance}%</div>
            </div>
            <div>
              <div class="meta-label">At-Risk Students</div>
              <div class="meta-val" style="color: #e11d48;">${atRiskCount}</div>
            </div>
            <div>
              <div class="meta-label">Top Performers</div>
              <div class="meta-val" style="color: #059669;">${topPerformersCount}</div>
            </div>
          </div>

          <div class="section-title">Academic Roster & Subject Marksheet</div>
          <table>
            <thead>
              <tr>
                <th style="width: 25px;">#</th>
                <th class="left" style="width: 80px;">Roll No</th>
                <th class="left">Student Name</th>
                <th class="left">Department</th>
                <th>Attd %</th>
                <th>LA&C</th>
                <th>Physics</th>
                <th>IP</th>
                <th>ED</th>
                <th>BEEE</th>
                <th>Total</th>
                <th>Pct %</th>
                <th>Grade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${studentRows}
            </tbody>
          </table>

          <div class="section-title">Recent Facial Recognition Verification Audit</div>
          <table>
            <thead>
              <tr>
                <th class="left">Scan Timestamp</th>
                <th class="left">Roll No</th>
                <th class="left">Student Name</th>
                <th class="left">Subject / Course</th>
                <th>Match Conf</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${recentLogsRows}
            </tbody>
          </table>

          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 30px;">
            <div style="font-size: 9px; color: #64748b;">
              Generated by Smart Attendance & Performance Analyzer (R23 Sem-I & Sem-II)<br/>
              Matrix Vector Verification Engine • Linear Algebra PCA Face Embeddings
            </div>
            <div class="signature-box">
              Course Coordinator Signature
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1 relative z-10">
          <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
            Student Attendance & Performance Table
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl font-medium">
            Complete academic audit roster linking student facial verification attendance stats, subject test scores, GPA metrics, and risk status classification.
          </p>
        </div>

        {/* Quick Action Export Buttons */}
        <div className="flex items-center gap-2 relative z-10 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-950 hover:bg-slate-900 text-cyan-300 border border-cyan-500/30 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            title="Export Attendance Roster to CSV File"
          >
            <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
            <span>EXPORT CSV</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold transition-all hover:scale-105 shadow-md shadow-cyan-600/20"
            title="Generate Printable PDF Teacher Record"
          >
            <Printer className="w-4 h-4 text-white" />
            <span>EXPORT PDF REPORT</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Total Enrolled</span>
            <p className="text-2xl font-black text-white mt-0.5">{totalStudents}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 text-cyan-400 border border-slate-800">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Avg Class Attendance</span>
            <p className="text-2xl font-black text-cyan-400 mt-0.5">{avgAttendance}%</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 text-cyan-400 border border-slate-800">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">At-Risk Students (&lt;75%)</span>
            <p className="text-2xl font-black text-rose-400 mt-0.5">{atRiskCount}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 text-rose-400 border border-slate-800">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Top Performers (&ge;9.0 GPA)</span>
            <p className="text-2xl font-black text-emerald-400 mt-0.5">{topPerformersCount}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 text-emerald-400 border border-slate-800">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Student Attendance & Performance Table Container */}
      <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl overflow-hidden space-y-4 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
              Comprehensive Student Attendance & Performance Table
            </h3>
            <p className="text-xs text-slate-400 mt-1">Select any row or Eye icon to inspect detailed subject marks & facial embeddings</p>
          </div>

          {/* Search, Filters & Export Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name or Roll No..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-44 sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e: any) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="All">All Statuses</option>
              <option value="At Risk">At Risk (&lt;75%)</option>
              <option value="Good Standing">Good Standing</option>
              <option value="Top Performer">Top Performer</option>
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
              <tr>
                <th className="p-3">Student Info</th>
                <th className="p-3">Department & Semester</th>
                <th className="p-3 cursor-pointer hover:text-white" onClick={() => toggleSort('attendancePct')}>
                  <div className="flex items-center gap-1">
                    <span>Attendance %</span>
                    <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                  </div>
                </th>
                <th className="p-3 cursor-pointer hover:text-white" onClick={() => toggleSort('gpa')}>
                  <div className="flex items-center gap-1">
                    <span>GPA Score</span>
                    <ArrowUpDown className="w-3 h-3 text-purple-400" />
                  </div>
                </th>
                <th className="p-3">Classes Attended</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500 text-xs">
                    No students match the selected search filter.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => handleRowClick(s)}
                    className="hover:bg-slate-800/50 transition-colors cursor-pointer group"
                  >
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={s.avatar}
                          alt={s.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-700 group-hover:border-indigo-500 transition-colors"
                        />
                        <div>
                          <p className="font-semibold text-white group-hover:text-indigo-300 transition-colors">{s.name}</p>
                          <p className="text-[10px] font-mono text-slate-400">{s.rollNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <p className="text-slate-200">{s.department}</p>
                      <p className="text-[10px] text-slate-400">{s.semester}</p>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              s.attendancePct < 75 ? 'bg-rose-500' : s.attendancePct >= 90 ? 'bg-emerald-400' : 'bg-indigo-500'
                            }`}
                            style={{ width: `${s.attendancePct}%` }}
                          />
                        </div>
                        <span className="font-bold text-white">{s.attendancePct}%</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className="font-extrabold text-purple-300 text-sm">{s.gpa}</span>
                      <span className="text-[10px] text-slate-400"> / 10</span>
                    </td>
                    <td className="p-3 text-slate-300 font-mono">
                      {s.totalClassesAttended} / {s.totalClassesHeld}
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          s.riskStatus === 'At Risk'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : s.riskStatus === 'Top Performer'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                        }`}
                      >
                        {s.riskStatus === 'At Risk' && <AlertTriangle className="w-3 h-3 text-rose-400" />}
                        {s.riskStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {onSendGmailAlert && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSendGmailAlert(s);
                            }}
                            className={`p-1.5 rounded-lg text-[10px] font-semibold flex items-center gap-1 transition-all ${
                              s.attendancePct < 75
                                ? 'bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-600/80 shadow-sm'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                            }`}
                            title="Send Gmail attendance alert notification"
                          >
                            <Mail className="w-3.5 h-3.5 text-rose-400" />
                            <span className="hidden sm:inline">Gmail Alert</span>
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRowClick(s);
                          }}
                          className="p-1.5 bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white rounded-lg transition-colors"
                          title="View Detailed Student Marksheet"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Inspection Modal */}
      <AnimatePresence>
        {inspectStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-700 max-w-xl w-full rounded-2xl p-6 text-slate-200 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setInspectStudent(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4">
                <img
                  src={inspectStudent.avatar}
                  alt={inspectStudent.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500"
                />
                <div>
                  <h3 className="text-lg font-bold text-white">{inspectStudent.name}</h3>
                  <p className="text-xs text-slate-400 font-mono">{inspectStudent.rollNo} • {inspectStudent.department}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {inspectStudent.semester}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        inspectStudent.riskStatus === 'At Risk'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : inspectStudent.riskStatus === 'Top Performer'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      }`}
                    >
                      {inspectStudent.riskStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Attendance & GPA High Level Cards */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Attendance Rate</span>
                  <p className="text-xl font-black text-cyan-400 mt-1">{inspectStudent.attendancePct}%</p>
                  <span className="text-[10px] text-slate-500">{inspectStudent.totalClassesAttended} of {inspectStudent.totalClassesHeld} classes attended</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">GPA Performance</span>
                  <p className="text-xl font-black text-purple-300 mt-1">{inspectStudent.gpa} / 10</p>
                  <span className="text-[10px] text-slate-500">Overall Grade: {inspectStudent.overallGrade || 'A'}</span>
                </div>
              </div>

              {/* Subject Scores Matrix */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    R23 Subject Test Scores:
                  </h4>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-800/40">
                    Total: {inspectStudent.totalMarks || Math.round((inspectStudent.gpa / 10) * 375)} / 375
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Linear Algebra & Calculus</span>
                    <span className="font-extrabold text-indigo-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.linearAlgebra || 0} / 75
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Engineering Physics</span>
                    <span className="font-extrabold text-sky-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.physics || 0} / 75
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Python Programming</span>
                    <span className="font-extrabold text-emerald-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.programming || 0} / 75
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Engineering Drawing</span>
                    <span className="font-extrabold text-purple-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.engineeringDrawing || 0} / 75
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">BEEE Electrical Engg</span>
                    <span className="font-extrabold text-amber-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.beee || 0} / 75
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Computer Vision & AI</span>
                    <span className="font-extrabold text-cyan-300 text-sm mt-1 block">
                      {inspectStudent.subjectScores.computerVision || 62} / 75
                    </span>
                  </div>
                </div>
              </div>

              {/* Student Identity Footer */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[10px] space-y-1">
                <span className="text-slate-400 font-bold block flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Student Verification Status:
                </span>
                <p className="text-emerald-400 font-medium">
                  Verified Student Profile • {inspectStudent.email}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setInspectStudent(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
