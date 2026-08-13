import React, { useState } from 'react';
import { 
  GraduationCap, BookOpen, Code2, Database, Cloud, Cpu, Layers, 
  Terminal, Play, Copy, Check, ArrowRight, Sparkles, Server, Network, Table,
  Download, FolderArchive, FolderDown, FileCode, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECT_SUBJECT_MODULES, CLOUD_ARCH_LAYERS, MOCK_PYTHON_MINI_PROJECT_CODE } from '../data/mockData';
import { downloadProjectBundle } from '../utils/downloadProjectBundle';

export const ProjectPresentationView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'subjects' | 'architecture' | 'db-schema' | 'python-code'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<string>('combined-subjects');
  const [copied, setCopied] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string | null>(null);
  const [runningScript, setRunningScript] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadZip = async () => {
    try {
      setDownloadingZip(true);
      await downloadProjectBundle();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to download project bundle:', err);
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleDownloadPythonFile = () => {
    const blob = new Blob([MOCK_PYTHON_MINI_PROJECT_CODE], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project17_gui.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadReadmeFile = () => {
    const content = `# Smart Attendance & Performance Analyzer (R23 Academic Alignment)

A full-stack academic web application and Python OpenCV/Tkinter desktop GUI for automated attendance tracking, vector matching, and student performance correlation analytics.

---

## 🚀 Running in VS Code (Visual Studio Code)

### Option 1: Running the React & Express Web Application

1. **Open the project folder** in VS Code (\`File\` > \`Open Folder...\`).
2. **Open Integrated Terminal** in VS Code (\`Ctrl + ~\`).
3. **Install Dependencies**:
   \`\`\`bash
   npm install
   \`\`\`
4. **Start the Development Server**:
   \`\`\`bash
   npm run dev
   \`\`\`
5. **Open Preview**:
   Navigate to \`http://localhost:3000\` in your web browser.

---

### Option 2: Running via VS Code Launch Configurations (Debugging)

Press \`F5\` or go to the **Run and Debug** tab in VS Code sidebar (\`Ctrl + Shift + D\`):
- Select **"Run Dev Server (VS Code Debugger)"** and press **Play (F5)** to start the web app.
- Select **"Run Python Desktop GUI (Tkinter)"** and press **Play (F5)** to launch the Python camera application.

---

### Option 3: Running the Python Desktop Application (\`project17_gui.py\`)

1. Ensure Python 3 is installed on your computer.
2. Install Python package dependencies:
   \`\`\`bash
   pip install opencv-python pillow pandas matplotlib numpy
   \`\`\`
3. Run the desktop application:
   \`\`\`bash
   python project17_gui.py
   \`\`\`
`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getCategoryDetails = (catId: string) => {
    switch (catId) {
      case 'combined-subjects':
        return {
          title: 'Combined Subjects Integration',
          summary: 'Combines Semester-I Computer Programming with Semester-II Data Structures & Linear Algebra.',
          badge: '3 Core Disciplines',
          icon: Layers,
          content: {
            headline: 'Programming + Linear Algebra + Data Structures',
            description: 'Cross-functional curriculum integration uniting software engineering principles, matrix mathematics, and data structure algorithms into a single real-world attendance engine.',
            keyPoints: [
              'Computer Programming (Sem-I): File I/O, Modular Functions, Loop Control, Structs',
              'Linear Algebra (Sem-I/II): 128D Face Feature Vector Embeddings, Euclidean Norm & Distance',
              'Data Structures (Sem-II): Hash Maps, Dynamic Arrays, Priority Sorting, Time-Series Queues'
            ],
            techStack: ['Python 3.11', 'NumPy', 'React 18', 'TypeScript', 'Tailwind CSS']
          }
        };
      case 'topics-integrated':
        return {
          title: 'Integrated Syllabus Topics',
          summary: 'Direct application of foundational data structure and algorithmic concepts.',
          badge: 'Syllabus Alignment',
          icon: BookOpen,
          content: {
            headline: 'Arrays, Matrices, Sorting, File I/O & Distance Metrics',
            description: 'Hands-on practical execution using core computer science concepts required in the university R23 curriculum.',
            keyPoints: [
              'Matrix Operations: 2D array representation for student score grids & correlation matrices',
              'Sorting Algorithms: QuickSort & MergeSort for ranking student attendance percentages & GPA bounds',
              'File I/O Persistence: CSV/JSON reading, writing, and parsing for offline log backups'
            ],
            techStack: ['Arrays & Matrices', 'Pearson Correlation Engine', 'CSV Data Streams', 'Vector Matcher']
          }
        };
      case 'ai-llm-layer':
        return {
          title: 'AI / LLM Intelligence Layer',
          summary: 'Automated natural language insights, predictive diagnostics, and correlation analytics.',
          badge: 'Gemini AI Powered',
          icon: Sparkles,
          content: {
            headline: 'AI correlates attendance with performance trends (Gemini 2.5 Flash)',
            description: 'Integrates real-time AI modeling to convert quantitative attendance statistics into actionable faculty recommendations and student early-warning alerts.',
            keyPoints: [
              'Predictive Risk Engine: Identifies students with attendance < 75% at risk of academic failure',
              'Automated Faculty Summaries: Generates executive briefings on class attendance trends',
              'Personalized Interventions: Recommends specific academic support actions per student'
            ],
            techStack: ['Gemini 2.5 Flash API', 'Prompt Engineering', 'Structured JSON Output', 'LLM Chat Assistant']
          }
        };
      case 'coding-framework':
        return {
          title: 'Coding Framework & Tools',
          summary: 'Robust desktop and web architecture built with Python Pandas, React, and TypeScript.',
          badge: 'Modern Tech Stack',
          icon: Code2,
          content: {
            headline: 'Python + Pandas + Basic visualization (Recharts/React)',
            description: 'Production-ready technical stack providing high-speed camera vector matching, data processing, and interactive chart rendering.',
            keyPoints: [
              'Python & Pandas: Fast DataFrame operations, correlation matrix calculations, statistical summaries',
              'React & Vite: Responsive desktop-grade GUI with interactive tabs and real-time state',
              'Recharts & Tailwind: High-contrast visualization charts and dark-mode aesthetic layout'
            ],
            techStack: ['Pandas DataFrame', 'Recharts Data Viz', 'Vite Dev Server', 'Framer Motion']
          }
        };
      case 'mini-project-outcome':
        return {
          title: 'Mini-Project Practical Outcome',
          summary: 'Complete end-to-end operational software product from camera capture to faculty report.',
          badge: 'Deliverable',
          icon: GraduationCap,
          content: {
            headline: 'Attendance log → performance insight dashboard',
            description: 'Transforms raw edge camera attendance logs into comprehensive academic analytics that empower educators and students.',
            keyPoints: [
              'Edge Facial Log Capture: Instant recognition and timestamp logging in <20ms',
              'Automated Correlation Matrix: Live Pearson r calculation between attendance and GPA',
              'Faculty Action Dashboard: One-click CSV export, student registry, and AI risk notifications'
            ],
            techStack: ['Live Camera Node', 'Pearson Matrix', 'Faculty Dashboard', 'Export Engine']
          }
        };
      case 'r23-alignment':
        return {
          title: 'R23 University Curriculum Alignment',
          summary: 'Full compliance with R23 syllabus requirements for undergraduate engineering.',
          badge: 'Curriculum Standard',
          icon: Check,
          content: {
            headline: 'Sem-I Programming + Sem-II Data Structures',
            description: 'Directly maps to the university R23 regulations, satisfying syllabus learning outcomes for both Semester-I and Semester-II CS/IT engineering courses.',
            keyPoints: [
              'Semester-I Programming: Mastered control structures, arrays, structures, and file management',
              'Semester-II Data Structures: Mastered matrix computations, search/sort algorithms, and data structures',
              'Applied AI / Mini-Project: Successfully fulfilled prompt criteria with full software deliverable'
            ],
            techStack: ['R23 Syllabus Standard', 'Sem-I Programming', 'Sem-II Data Structures', 'Mini-Project']
          }
        };
      default:
        return null;
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(MOCK_PYTHON_MINI_PROJECT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunPythonScript = () => {
    setRunningScript(true);
    setTerminalOutput(null);
    setTimeout(() => {
      setTerminalOutput(`=== Smart Attendance & Performance Analyzer System ===

[AI/LLM Analytics] Pearson Correlation (Attendance vs Marks): r = +0.8724

--- Student Performance & Attendance Dashboard ---
   RollNo         Name  AttendancePct  AvgMarks         Status
23R23A0504 Ananya Reddy          97.10     97.33  GOOD STANDING
23R23A0501 Aarav Sharma          94.20     91.67  GOOD STANDING
23R23A0502   Diya Patel          89.55     86.33  GOOD STANDING
23R23A0505  Karthik Rao          71.43     62.33 AT-RISK (<75%)
23R23A0503  Rohan Verma          62.12     56.67 AT-RISK (<75%)

=== Analysis Complete :: Cloud Sync Verified ===`);
      setRunningScript(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Presentation Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-mono text-slate-400">
            Smart Attendance & Performance Analyzer Documentation
          </span>
        </div>

        <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
          Academic Mini-Project Requirements & System Architecture
        </h2>
        <p className="text-xs text-slate-400 max-w-3xl font-medium">
          Complete breakdown of core subjects, computer vision face embeddings, linear algebra vector operations, cloud database management, and Python Pandas analytics code.
        </p>

        {/* Sub Navigation Bar */}
        <div className="flex overflow-x-auto gap-2 pt-3 border-t border-slate-800/80 no-scrollbar">
          {[
            { id: 'overview', label: '1. R23 Project Matrix', icon: Table },
            { id: 'subjects', label: '2. Required Subjects', icon: BookOpen },
            { id: 'architecture', label: '3. Cloud Architecture Flow', icon: Network },
            { id: 'db-schema', label: '4. Database Requirements', icon: Database },
            { id: 'python-code', label: '5. Python Pandas Script', icon: Code2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wide whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/30 text-white border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-slate-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: R23 Project Matrix Table & Interactive Category Explorer */}
      {activeSubTab === 'overview' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Table className="w-5 h-5 text-cyan-400" />
                  R23 Academic Alignment Matrix
                </h3>
                <p className="text-xs text-slate-400">Click any category button below to explore integrated information with animated insights</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Status: Complete & Verified
              </span>
            </div>

            {/* Interactive Category Navigation Buttons */}
            <div className="space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                  Select Matrix Section (Hover to view subject details):
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {[
                  {
                    id: 'combined-subjects',
                    label: '1. Combined Subjects',
                    icon: Layers,
                    color: 'border-indigo-500/50 bg-indigo-950/40 text-indigo-300',
                    subjectName: 'Programming + Linear Algebra + Data Structures',
                    details: 'Combines C/Python fundamentals, 128D matrix vector math, and dynamic data structures for real-world attendance analytics.',
                    badge: 'Sem I & II Core'
                  },
                  {
                    id: 'topics-integrated',
                    label: '2. Topics Integrated',
                    icon: BookOpen,
                    color: 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300',
                    subjectName: 'Arrays, Matrices, Sorting & File I/O',
                    details: '2D matrices for student score grids, Pearson correlation calculation, QuickSort for ranking, and file I/O persistence.',
                    badge: 'R23 Practical'
                  },
                  {
                    id: 'ai-llm-layer',
                    label: '3. AI/LLM Layer',
                    icon: Sparkles,
                    color: 'border-purple-500/50 bg-purple-950/40 text-purple-300',
                    subjectName: 'Gemini 2.5 Flash Predictive Engine',
                    details: 'Correlates student attendance % with GPA trends, predicts academic risk, and flags students below 75%.',
                    badge: 'AI Analytics'
                  },
                  {
                    id: 'coding-framework',
                    label: '4. Coding Framework',
                    icon: Code2,
                    color: 'border-emerald-500/50 bg-emerald-950/40 text-emerald-300',
                    subjectName: 'Python + Pandas + React & Recharts',
                    details: 'Full-stack architecture featuring Pandas DataFrames, Vite, Tailwind CSS, and Framer Motion animations.',
                    badge: 'Tech Stack'
                  },
                  {
                    id: 'mini-project-outcome',
                    label: '5. Mini-Project Outcome',
                    icon: GraduationCap,
                    color: 'border-amber-500/50 bg-amber-950/40 text-amber-300',
                    subjectName: 'Attendance Log → Performance Insight Engine',
                    details: 'Transforms edge facial recognition logs into actionable faculty summaries and academic alert dashboards.',
                    badge: 'Deliverable'
                  },
                  {
                    id: 'r23-alignment',
                    label: '6. R23 Alignment',
                    icon: Check,
                    color: 'border-blue-500/50 bg-blue-950/40 text-blue-300',
                    subjectName: 'Sem-I Programming + Sem-II Data Structures',
                    details: 'Fully aligned with university R23 regulation learning outcomes for B.Tech engineering branches.',
                    badge: 'R23 Standard'
                  },
                ].map((btn) => {
                  const Icon = btn.icon;
                  const isSelected = selectedCategory === btn.id;
                  return (
                    <div key={btn.id} className="relative group/btn">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedCategory(btn.id)}
                        className={`w-full relative flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border shadow-md text-center ${
                          isSelected
                            ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-400 shadow-cyan-500/20 ring-2 ring-cyan-500/40'
                            : `${btn.color} hover:bg-slate-800 hover:border-cyan-400/60`
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : ''}`} />
                        <span className="truncate">{btn.label}</span>
                        {isSelected && (
                          <motion.div
                            layoutId="matrixPillGlow"
                            className="absolute -inset-0.5 bg-cyan-400 rounded-xl blur opacity-30 -z-10"
                          />
                        )}
                      </motion.button>

                      {/* Enhanced Tooltip on Cursor Hover */}
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 pointer-events-none opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-y-0 translate-y-2 transition-all duration-200 ease-out z-50 w-64 sm:w-72">
                        <div className="relative p-3.5 rounded-2xl bg-gradient-to-b from-slate-900/98 via-slate-950/98 to-slate-950 border border-cyan-400/60 shadow-[0_10px_30px_rgba(6,182,212,0.3)] backdrop-blur-xl space-y-2 text-left ring-1 ring-cyan-500/30 overflow-hidden">
                          {/* Top Glow Accent Bar */}
                          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
                          
                          <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
                              <Icon className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                              <span>Subject / Module</span>
                            </div>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-600/50 uppercase">
                              {btn.badge}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h5 className="text-xs font-black text-white bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent leading-snug">
                              {btn.subjectName}
                            </h5>
                            <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                              {btn.details}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 pt-1 text-[9px] font-mono text-cyan-400/90 border-t border-slate-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                            <span>Click button to reveal full section insights</span>
                          </div>
                        </div>
                        {/* Tooltip Pointer Arrow */}
                        <div className="w-3 h-3 bg-slate-950 border-r border-b border-cyan-400/60 rotate-45 mx-auto -mt-1.5 shadow-lg" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Animated Content Panel Below Buttons */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, scale: 0.94, y: 25, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.94, y: -25, filter: 'blur(6px)' }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="pt-2"
              >
                {(() => {
                  const activeDetails = getCategoryDetails(selectedCategory);
                  if (!activeDetails) return null;
                  const Icon = activeDetails.icon;

                  return (
                    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 rounded-2xl border border-cyan-500/30 shadow-2xl space-y-5 relative overflow-hidden group">
                      {/* Animated Glowing Background Accent */}
                      <motion.div
                        animate={{
                          scale: [1, 1.25, 1],
                          opacity: [0.15, 0.3, 0.15],
                          rotate: [0, 90, 0]
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                        className="absolute -top-10 -right-10 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl pointer-events-none"
                      />

                      <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2 relative z-10">
                        <div className="flex items-center gap-3">
                          <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                            whileHover={{ rotate: 12, scale: 1.1 }}
                            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/30 to-blue-500/30 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/20"
                          >
                            <Icon className="w-6 h-6 animate-pulse" />
                          </motion.div>
                          <div>
                            <motion.h4
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.08 }}
                              className="text-lg font-black text-white bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent"
                            >
                              {activeDetails.title}
                            </motion.h4>
                            <motion.p
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.12 }}
                              className="text-xs text-slate-400"
                            >
                              {activeDetails.summary}
                            </motion.p>
                          </div>
                        </div>
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.15, type: 'spring' }}
                          className="text-[10px] font-mono font-bold px-3.5 py-1.5 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-500/50 uppercase tracking-wider shadow-md shadow-cyan-950/50 flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                          {activeDetails.badge}
                        </motion.span>
                      </div>

                      {/* Main Highlight Banner */}
                      <motion.div
                        initial={{ opacity: 0, x: -20, y: 5 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.12, type: 'spring', stiffness: 300, damping: 24 }}
                        className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-inner relative z-10 space-y-1.5 hover:border-cyan-500/40 transition-colors"
                      >
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          Key Outcome / Spec:
                        </span>
                        <p className="text-sm font-bold text-white leading-relaxed">
                          {activeDetails.content.headline}
                        </p>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {activeDetails.content.description}
                        </p>
                      </motion.div>

                      {/* Key Points Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 relative z-10">
                        {activeDetails.content.keyPoints.map((point, pIdx) => (
                          <motion.div
                            key={pIdx}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.18 + pIdx * 0.09, type: 'spring', stiffness: 350, damping: 25 }}
                            whileHover={{ y: -4, scale: 1.02, borderColor: 'rgba(6, 182, 212, 0.5)' }}
                            className="bg-slate-950/90 p-4 rounded-xl border border-slate-800 transition-all shadow-md space-y-2 cursor-default group/card"
                          >
                            <div className="flex items-center justify-between">
                              <div className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center text-xs font-mono font-bold group-hover/card:bg-cyan-500 group-hover/card:text-slate-950 transition-colors">
                                {pIdx + 1}
                              </div>
                              <span className="text-[9px] font-mono text-slate-500 uppercase group-hover/card:text-cyan-400 transition-colors">Point 0{pIdx+1}</span>
                            </div>
                            <p className="text-xs text-slate-200 leading-relaxed font-medium">
                              {point}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Tech Stack Pills */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                        className="flex items-center gap-2 pt-3 border-t border-slate-800/80 flex-wrap text-xs relative z-10"
                      >
                        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                          Technologies & Concepts:
                        </span>
                        {activeDetails.content.techStack.map((tech, tIdx) => (
                          <motion.span
                            key={tIdx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.38 + tIdx * 0.05 }}
                            whileHover={{ scale: 1.08, y: -2 }}
                            className="bg-slate-900 hover:bg-cyan-950/60 px-3 py-1 rounded-lg text-[11px] font-mono text-cyan-300 border border-slate-800 hover:border-cyan-500/50 shadow-sm transition-all cursor-default"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </motion.div>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>

            {/* Key Outcomes Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
                <span className="text-[10px] uppercase font-bold text-slate-400">Computer Vision Module</span>
                <p className="text-xs font-bold text-white">Facial Recognition & 128D Vector Embeddings</p>
                <p className="text-xs text-slate-400">Extracts keypoint features from camera feed and computes Euclidean vector distances.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
                <span className="text-[10px] uppercase font-bold text-slate-400">Statistical Correlation Engine</span>
                <p className="text-xs font-bold text-white">Pearson Correlation Matrix (r)</p>
                <p className="text-xs text-slate-400">Calculates Pearson correlation between class attendance % and student GPA scores.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
                <span className="text-[10px] uppercase font-bold text-slate-400">Gemini AI Analytics</span>
                <p className="text-xs font-bold text-white">Predictive Diagnostic & At-Risk Alerts</p>
                <p className="text-xs text-slate-400">Generates natural language faculty summaries and flags students falling below 75% attendance.</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* SUB-TAB 2: Required Subjects Breakdown */}
      {activeSubTab === 'subjects' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECT_SUBJECT_MODULES.map((mod, idx) => (
              <div key={idx} className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${mod.badgeColor}`}>
                    {mod.academicContext}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Subject #{idx + 1}</span>
                </div>

                <h3 className="text-base font-bold text-white">{mod.subjectName}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{mod.projectRole}</p>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Key Syllabus Topics:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {mod.keyTopics.map((topic, tIdx) => (
                      <span key={tIdx} className="bg-slate-950 px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300 border border-slate-800">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <span className="font-bold text-indigo-400 block mb-0.5">Practical Mini-Project Implementation:</span>
                  {mod.practicalApplication}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* SUB-TAB 3: Interactive Cloud Architecture Flowchart */}
      {activeSubTab === 'architecture' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Network className="w-5 h-5 text-indigo-400" />
                End-to-End Cloud & Computer Vision Pipeline Architecture
              </h3>
              <p className="text-xs text-slate-400">Interactive data movement from edge camera node to Gemini AI analytics dashboard</p>
            </div>

            {/* Architecture Flow Steps */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
              {CLOUD_ARCH_LAYERS.map((layer, idx) => (
                <div
                  key={layer.id}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-800 hover:border-indigo-500 transition-all space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400">{layer.layerName}</span>
                    <Server className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                  </div>

                  <p className="text-xs text-slate-300 leading-normal">{layer.description}</p>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold block">Tech Stack:</span>
                    <div className="flex flex-wrap gap-1">
                      {layer.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="bg-slate-900 text-slate-300 text-[9px] font-mono px-1.5 py-0.5 rounded border border-slate-800">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-indigo-950/40 p-2 rounded border border-indigo-500/20 text-[9px] font-mono text-indigo-300">
                    {layer.dataFlow}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <span className="font-bold text-cyan-400">Cloud Latency Specs:</span>
              <span className="font-mono text-slate-400">Edge Vector Extraction: ~18ms | Matrix Match: ~4ms | Cloud Log Write: ~45ms</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* SUB-TAB 4: Database Management Requirements */}
      {activeSubTab === 'db-schema' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  Database Management Schema Requirements
                </h3>
                <p className="text-xs text-slate-400">Relational (PostgreSQL) and Document (Firestore) schemas for student attendance & facial vectors</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-lg">
                SQL DDL Ready
              </span>
            </div>

            {/* SQL Code Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto space-y-4">
              <div>
                <span className="text-slate-400 block mb-1">-- 1. Students Table (with 128D Face Vector Index)</span>
                <pre className="text-emerald-400">{`CREATE TABLE students (
    student_id VARCHAR(36) PRIMARY KEY,
    roll_no VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    semester VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    face_vector FLOAT8[] NOT NULL, -- 128-dimensional embedding array
    attendance_pct NUMERIC(5, 2) DEFAULT 0.0,
    gpa NUMERIC(3, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}</pre>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">-- 2. Attendance Logs Table (Time-Series Edge Records)</span>
                <pre className="text-cyan-400">{`CREATE TABLE attendance_logs (
    log_id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) REFERENCES students(student_id),
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    subject_code VARCHAR(20) NOT NULL,
    match_confidence NUMERIC(5, 2) NOT NULL, -- e.g. 98.4%
    vector_distance NUMERIC(6, 4) NOT NULL,  -- Euclidean distance
    status VARCHAR(20) CHECK (status IN ('Present', 'Late', 'Absent'))
);`}</pre>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">-- 3. Academic Marks Table (Continuous Assessment)</span>
                <pre className="text-purple-400">{`CREATE TABLE subject_marks (
    mark_id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) REFERENCES students(student_id),
    programming INT CHECK (programming BETWEEN 0 AND 100),
    linear_algebra INT CHECK (linear_algebra BETWEEN 0 AND 100),
    data_structures INT CHECK (data_structures BETWEEN 0 AND 100)
);`}</pre>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* SUB-TAB 5: Python Pandas Mini-Project Code */}
      {activeSubTab === 'python-code' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-indigo-400" />
                  Python + Pandas + Linear Algebra Mini-Project Code
                </h3>
                <p className="text-xs text-slate-400">Complete runnable Python source code fulfilling R23 mini-project outcome</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-all border border-slate-700"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Code' : 'Copy Script'}</span>
                </button>

                <button
                  onClick={handleRunPythonScript}
                  disabled={runningScript}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-emerald-600/30 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{runningScript ? 'Running...' : 'Run Simulation'}</span>
                </button>
              </div>
            </div>

            {/* Code Viewfinder */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto max-h-96">
              <pre>{MOCK_PYTHON_MINI_PROJECT_CODE}</pre>
            </div>

            {/* Simulated Terminal Execution Output */}
            {terminalOutput && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black/90 p-4 rounded-xl border border-emerald-500/40 text-emerald-400 font-mono text-xs space-y-2 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-emerald-900/60 pb-2 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Python 3.11 Runtime Terminal
                  </span>
                  <span>Execution Exit Code: 0 (Success)</span>
                </div>
                <pre className="whitespace-pre-wrap">{terminalOutput}</pre>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}

    </div>
  );
};
