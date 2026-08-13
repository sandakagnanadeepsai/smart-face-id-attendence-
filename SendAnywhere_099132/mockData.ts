import { Student, AttendanceRecord, SubjectCourse, ProjectSubjectModule, CloudArchLayer } from '../types';

// Helper to generate normalized mock 128-dimensional vector
export function generateMockVector(seed: number): number[] {
  const vec: number[] = [];
  let sumSq = 0;
  for (let i = 0; i < 128; i++) {
    const val = Math.sin(seed * (i + 1) * 0.1) * 0.5 + Math.cos(seed + i * 0.2) * 0.5;
    vec.push(val);
    sumSq += val * val;
  }
  const norm = Math.sqrt(sumSq) || 1;
  return vec.map((v) => Number((v / norm).toFixed(4)));
}

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-7',
    rollNo: '25621A4201',
    name: 'P. Sai Teja',
    gender: 'M',
    department: 'Computer Science',
    semester: 'Sem II (R23)',
    email: 'saiteja.p@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(7),
    attendancePct: 78.0,
    gpa: 7.5,
    percentage: 75.0,
    overallGrade: 'B',
    totalMarks: 280,
    subjectScores: {
      linearAlgebra: 58,
      physics: 56,
      programming: 60,
      engineeringDrawing: 52,
      beee: 54,
      dataStructures: 55,
      computerVision: 57,
      cloudAnalytics: 55,
    },
    componentScores: { lac: 25, physics: 24, ip: 26, ed: 22, beee: 23 },
    totalClassesAttended: 53,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-23 11:10 AM',
  },
  {
    id: 'std-6',
    rollNo: '25621A4202',
    name: 'B. Sri Lakshmi',
    gender: 'F',
    department: 'Computer Science',
    semester: 'Sem II (R23)',
    email: 'srilakshmi.b@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(6),
    attendancePct: 97.0,
    gpa: 9.46,
    percentage: 94.6,
    overallGrade: 'A+',
    totalMarks: 355,
    subjectScores: {
      linearAlgebra: 72,
      physics: 70,
      programming: 74,
      engineeringDrawing: 68,
      beee: 71,
      dataStructures: 72,
      computerVision: 73,
      cloudAnalytics: 71,
    },
    componentScores: { lac: 30, physics: 29, ip: 30, ed: 28, beee: 29 },
    totalClassesAttended: 66,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:12 AM',
  },
  {
    id: 'std-8',
    rollNo: '25621A4203',
    name: 'G. Tejaswini',
    gender: 'F',
    department: 'Computer Science',
    semester: 'Sem II (R23)',
    email: 'tejaswini.g@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(8),
    attendancePct: 56.0,
    gpa: 5.34,
    percentage: 53.4,
    overallGrade: 'D',
    totalMarks: 199,
    subjectScores: {
      linearAlgebra: 41,
      physics: 43,
      programming: 39,
      engineeringDrawing: 36,
      beee: 40,
      dataStructures: 40,
      computerVision: 41,
      cloudAnalytics: 39,
    },
    componentScores: { lac: 18, physics: 19, ip: 17, ed: 16, beee: 18 },
    totalClassesAttended: 38,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-21 02:20 PM',
  },
  {
    id: 'std-9',
    rollNo: '25621A4204',
    name: 'M. Bhavani Shankar',
    gender: 'M',
    department: 'Computer Science',
    semester: 'Sem II (R23)',
    email: 'bhavanishankar.m@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(9),
    attendancePct: 87.5,
    gpa: 8.66,
    percentage: 86.6,
    overallGrade: 'A',
    totalMarks: 323,
    subjectScores: {
      linearAlgebra: 66,
      physics: 64,
      programming: 67,
      engineeringDrawing: 61,
      beee: 65,
      dataStructures: 64,
      computerVision: 66,
      cloudAnalytics: 65,
    },
    componentScores: { lac: 28, physics: 27, ip: 29, ed: 26, beee: 28 },
    totalClassesAttended: 59,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:22 AM',
  },
  {
    id: 'std-10',
    rollNo: '25621A4205',
    name: 'C. Anusha',
    gender: 'F',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'anusha.c@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(10),
    attendancePct: 94.0,
    gpa: 9.02,
    percentage: 90.2,
    overallGrade: 'A+',
    totalMarks: 338,
    subjectScores: {
      linearAlgebra: 68,
      physics: 70,
      programming: 67,
      engineeringDrawing: 64,
      beee: 69,
      dataStructures: 69,
      computerVision: 70,
      cloudAnalytics: 68,
    },
    componentScores: { lac: 29, physics: 30, ip: 28, ed: 27, beee: 29 },
    totalClassesAttended: 64,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:10 AM',
  },
  {
    id: 'std-11',
    rollNo: '25621A4206',
    name: 'Y. Lokesh Naidu',
    gender: 'M',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'lokeshnaidu.y@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(11),
    attendancePct: 69.0,
    gpa: 6.5,
    percentage: 65.0,
    overallGrade: 'C',
    totalMarks: 243,
    subjectScores: {
      linearAlgebra: 51,
      physics: 46,
      programming: 52,
      engineeringDrawing: 45,
      beee: 49,
      dataStructures: 48,
      computerVision: 49,
      cloudAnalytics: 47,
    },
    componentScores: { lac: 22, physics: 20, ip: 23, ed: 19, beee: 21 },
    totalClassesAttended: 47,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-22 03:40 PM',
  },
  {
    id: 'std-12',
    rollNo: '25621A4207',
    name: 'K. Mounika',
    gender: 'F',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'mounika.k@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(12),
    attendancePct: 84.0,
    gpa: 8.28,
    percentage: 82.8,
    overallGrade: 'A',
    totalMarks: 309,
    subjectScores: {
      linearAlgebra: 63,
      physics: 64,
      programming: 61,
      engineeringDrawing: 59,
      beee: 62,
      dataStructures: 61,
      computerVision: 63,
      cloudAnalytics: 62,
    },
    componentScores: { lac: 27, physics: 28, ip: 26, ed: 25, beee: 27 },
    totalClassesAttended: 57,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-24 09:25 AM',
  },
  {
    id: 'std-13',
    rollNo: '25621A4208',
    name: 'Ch. Tarun Kumar',
    gender: 'M',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'tarunkumar.ch@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(13),
    attendancePct: 46.0,
    gpa: 4.4,
    percentage: 44.0,
    overallGrade: 'F',
    totalMarks: 164,
    subjectScores: {
      linearAlgebra: 31,
      physics: 34,
      programming: 37,
      engineeringDrawing: 30,
      beee: 32,
      dataStructures: 31,
      computerVision: 34,
      cloudAnalytics: 31,
    },
    componentScores: { lac: 15, physics: 16, ip: 18, ed: 14, beee: 15 },
    totalClassesAttended: 31,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-19 11:00 AM',
  },
  {
    id: 'std-14',
    rollNo: '25621A4209',
    name: 'V. Sai Ram',
    gender: 'M',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'sairam.v@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(14),
    attendancePct: 81.0,
    gpa: 7.88,
    percentage: 78.8,
    overallGrade: 'B',
    totalMarks: 294,
    subjectScores: {
      linearAlgebra: 60,
      physics: 58,
      programming: 61,
      engineeringDrawing: 56,
      beee: 59,
      dataStructures: 58,
      computerVision: 60,
      cloudAnalytics: 58,
    },
    componentScores: { lac: 26, physics: 25, ip: 27, ed: 24, beee: 26 },
    totalClassesAttended: 55,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-23 09:30 AM',
  },
  {
    id: 'std-15',
    rollNo: '25621A4210',
    name: 'D. Sravani',
    gender: 'F',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'sravani.d@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(15),
    attendancePct: 91.0,
    gpa: 8.76,
    percentage: 87.6,
    overallGrade: 'A+',
    totalMarks: 328,
    subjectScores: {
      linearAlgebra: 67,
      physics: 67,
      programming: 65,
      engineeringDrawing: 63,
      beee: 66,
      dataStructures: 66,
      computerVision: 67,
      cloudAnalytics: 65,
    },
    componentScores: { lac: 28, physics: 29, ip: 27, ed: 28, beee: 28 },
    totalClassesAttended: 62,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:14 AM',
  },
  {
    id: 'std-16',
    rollNo: '25621A4211',
    name: 'A. Manikanta',
    gender: 'M',
    department: 'Information Tech',
    semester: 'Sem II (R23)',
    email: 'manikanta.a@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(16),
    attendancePct: 52.0,
    gpa: 4.88,
    percentage: 48.8,
    overallGrade: 'D',
    totalMarks: 183,
    subjectScores: {
      linearAlgebra: 37,
      physics: 39,
      programming: 36,
      engineeringDrawing: 34,
      beee: 37,
      dataStructures: 35,
      computerVision: 37,
      cloudAnalytics: 36,
    },
    componentScores: { lac: 17, physics: 18, ip: 16, ed: 15, beee: 17 },
    totalClassesAttended: 35,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-20 02:15 PM',
  },
  {
    id: 'std-17',
    rollNo: '25621A4212',
    name: 'T. Siva Rama Krishna',
    gender: 'M',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'sivaramakrishna.t@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(17),
    attendancePct: 85.0,
    gpa: 8.32,
    percentage: 83.2,
    overallGrade: 'A',
    totalMarks: 311,
    subjectScores: {
      linearAlgebra: 61,
      physics: 64,
      programming: 60,
      engineeringDrawing: 64,
      beee: 62,
      dataStructures: 61,
      computerVision: 63,
      cloudAnalytics: 62,
    },
    componentScores: { lac: 26, physics: 27, ip: 25, ed: 28, beee: 26 },
    totalClassesAttended: 58,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-24 09:28 AM',
  },
  {
    id: 'std-18',
    rollNo: '25621A4213',
    name: 'B. Divya Vani',
    gender: 'F',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'divyavani.b@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(18),
    attendancePct: 96.5,
    gpa: 9.44,
    percentage: 94.4,
    overallGrade: 'A+',
    totalMarks: 353,
    subjectScores: {
      linearAlgebra: 71,
      physics: 69,
      programming: 72,
      engineeringDrawing: 70,
      beee: 71,
      dataStructures: 71,
      computerVision: 72,
      cloudAnalytics: 70,
    },
    componentScores: { lac: 30, physics: 29, ip: 30, ed: 29, beee: 30 },
    totalClassesAttended: 65,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:08 AM',
  },
  {
    id: 'std-19',
    rollNo: '25621A4214',
    name: 'N. Pawan Kalyan',
    gender: 'M',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'pawankalyan.n@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(19),
    attendancePct: 61.5,
    gpa: 5.98,
    percentage: 59.8,
    overallGrade: 'C',
    totalMarks: 224,
    subjectScores: {
      linearAlgebra: 45,
      physics: 48,
      programming: 43,
      engineeringDrawing: 42,
      beee: 46,
      dataStructures: 44,
      computerVision: 46,
      cloudAnalytics: 43,
    },
    componentScores: { lac: 20, physics: 21, ip: 19, ed: 18, beee: 20 },
    totalClassesAttended: 42,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-22 10:40 AM',
  },
  {
    id: 'std-20',
    rollNo: '25621A4215',
    name: 'R. Akhila',
    gender: 'F',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'akhila.r@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(20),
    attendancePct: 86.0,
    gpa: 8.48,
    percentage: 84.8,
    overallGrade: 'A',
    totalMarks: 318,
    subjectScores: {
      linearAlgebra: 64,
      physics: 63,
      programming: 66,
      engineeringDrawing: 61,
      beee: 64,
      dataStructures: 63,
      computerVision: 64,
      cloudAnalytics: 64,
    },
    componentScores: { lac: 28, physics: 27, ip: 29, ed: 26, beee: 27 },
    totalClassesAttended: 58,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-24 09:22 AM',
  },
  {
    id: 'std-21',
    rollNo: '25621A4216',
    name: 'K. Nageswara Rao',
    gender: 'M',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'nageswararao.k@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(21),
    attendancePct: 49.0,
    gpa: 4.62,
    percentage: 46.2,
    overallGrade: 'F',
    totalMarks: 172,
    subjectScores: {
      linearAlgebra: 36,
      physics: 34,
      programming: 37,
      engineeringDrawing: 31,
      beee: 34,
      dataStructures: 34,
      computerVision: 36,
      cloudAnalytics: 33,
    },
    componentScores: { lac: 16, physics: 15, ip: 17, ed: 14, beee: 16 },
    totalClassesAttended: 33,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-21 03:00 PM',
  },
  {
    id: 'std-22',
    rollNo: '25621A4217',
    name: 'M. Durga Prasad',
    gender: 'M',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'durgaprasad.m@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(22),
    attendancePct: 74.0,
    gpa: 7.38,
    percentage: 73.8,
    overallGrade: 'B',
    totalMarks: 275,
    subjectScores: {
      linearAlgebra: 56,
      physics: 58,
      programming: 54,
      engineeringDrawing: 52,
      beee: 55,
      dataStructures: 55,
      computerVision: 56,
      cloudAnalytics: 54,
    },
    componentScores: { lac: 24, physics: 25, ip: 23, ed: 22, beee: 24 },
    totalClassesAttended: 50,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-23 01:15 PM',
  },
  {
    id: 'std-23',
    rollNo: '25621A4218',
    name: 'S. Ramya',
    gender: 'F',
    department: 'Electrical',
    semester: 'Sem II (R23)',
    email: 'ramya.s@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(23),
    attendancePct: 90.0,
    gpa: 8.86,
    percentage: 88.6,
    overallGrade: 'A+',
    totalMarks: 332,
    subjectScores: {
      linearAlgebra: 67,
      physics: 66,
      programming: 68,
      engineeringDrawing: 64,
      beee: 67,
      dataStructures: 67,
      computerVision: 68,
      cloudAnalytics: 66,
    },
    componentScores: { lac: 29, physics: 28, ip: 29, ed: 27, beee: 28 },
    totalClassesAttended: 61,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:16 AM',
  },
  {
    id: 'std-24',
    rollNo: '25621A4219',
    name: 'J. Vamsi Krishna',
    gender: 'M',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'vamsikrishna.j@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(24),
    attendancePct: 80.5,
    gpa: 7.98,
    percentage: 79.8,
    overallGrade: 'B',
    totalMarks: 299,
    subjectScores: {
      linearAlgebra: 59,
      physics: 57,
      programming: 61,
      engineeringDrawing: 64,
      beee: 58,
      dataStructures: 59,
      computerVision: 61,
      cloudAnalytics: 58,
    },
    componentScores: { lac: 25, physics: 24, ip: 26, ed: 28, beee: 25 },
    totalClassesAttended: 55,
    totalClassesHeld: 68,
    riskStatus: 'Good Standing',
    lastScanned: '2026-07-23 10:00 AM',
  },
  {
    id: 'std-25',
    rollNo: '25621A4220',
    name: 'E. Hymavathi',
    gender: 'F',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'hymavathi.e@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(25),
    attendancePct: 88.0,
    gpa: 8.68,
    percentage: 86.8,
    overallGrade: 'A',
    totalMarks: 324,
    subjectScores: {
      linearAlgebra: 66,
      physics: 67,
      programming: 64,
      engineeringDrawing: 62,
      beee: 65,
      dataStructures: 65,
      computerVision: 67,
      cloudAnalytics: 64,
    },
    componentScores: { lac: 28, physics: 29, ip: 27, ed: 26, beee: 28 },
    totalClassesAttended: 60,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:21 AM',
  },
  {
    id: 'std-26',
    rollNo: '25621A4221',
    name: 'G. Srinivasa Rao',
    gender: 'M',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'srinivasarao.g@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(26),
    attendancePct: 55.0,
    gpa: 5.3,
    percentage: 53.0,
    overallGrade: 'D',
    totalMarks: 197,
    subjectScores: {
      linearAlgebra: 39,
      physics: 37,
      programming: 40,
      engineeringDrawing: 43,
      beee: 38,
      dataStructures: 39,
      computerVision: 40,
      cloudAnalytics: 38,
    },
    componentScores: { lac: 17, physics: 16, ip: 18, ed: 19, beee: 17 },
    totalClassesAttended: 37,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-20 11:20 AM',
  },
  {
    id: 'std-27',
    rollNo: '25621A4222',
    name: 'K. Phanindra',
    gender: 'M',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'phanindra.k@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(27),
    attendancePct: 71.0,
    gpa: 7.0,
    percentage: 70.0,
    overallGrade: 'C',
    totalMarks: 262,
    subjectScores: {
      linearAlgebra: 52,
      physics: 53,
      programming: 50,
      engineeringDrawing: 55,
      beee: 52,
      dataStructures: 52,
      computerVision: 53,
      cloudAnalytics: 51,
    },
    componentScores: { lac: 22, physics: 23, ip: 21, ed: 24, beee: 22 },
    totalClassesAttended: 48,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-22 04:10 PM',
  },
  {
    id: 'std-28',
    rollNo: '25621A4223',
    name: 'P. Gowtham',
    gender: 'M',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'gowtham.p@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(28),
    attendancePct: 93.0,
    gpa: 9.16,
    percentage: 91.6,
    overallGrade: 'A+',
    totalMarks: 343,
    subjectScores: {
      linearAlgebra: 69,
      physics: 67,
      programming: 70,
      engineeringDrawing: 68,
      beee: 69,
      dataStructures: 70,
      computerVision: 70,
      cloudAnalytics: 69,
    },
    componentScores: { lac: 29, physics: 28, ip: 30, ed: 29, beee: 29 },
    totalClassesAttended: 63,
    totalClassesHeld: 68,
    riskStatus: 'Top Performer',
    lastScanned: '2026-07-24 09:11 AM',
  },
  {
    id: 'std-29',
    rollNo: '25621A4224',
    name: 'M. Chandrasekhar',
    gender: 'M',
    department: 'Mechanical',
    semester: 'Sem II (R23)',
    email: 'chandrasekhar.m@institution.edu',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=250',
    faceVector: generateMockVector(29),
    attendancePct: 45.0,
    gpa: 4.4,
    percentage: 44.0,
    overallGrade: 'F',
    totalMarks: 164,
    subjectScores: {
      linearAlgebra: 33,
      physics: 31,
      programming: 34,
      engineeringDrawing: 34,
      beee: 32,
      dataStructures: 32,
      computerVision: 34,
      cloudAnalytics: 31,
    },
    componentScores: { lac: 15, physics: 14, ip: 16, ed: 15, beee: 15 },
    totalClassesAttended: 30,
    totalClassesHeld: 68,
    riskStatus: 'At Risk',
    lastScanned: '2026-07-18 09:45 AM',
  },
];

export const INITIAL_ATTENDANCE_LOGS: AttendanceRecord[] = [
  {
    id: 'log-1001',
    studentId: 'std-7',
    studentName: 'P. Sai Teja',
    rollNo: '25621A4201',
    timestamp: '2026-07-24 09:15 AM',
    subject: 'LA&C Vector Matrices',
    matchConfidence: 99.4,
    faceVectorDistance: 0.08,
    status: 'Present',
    method: 'Facial Scanner',
  },
  {
    id: 'log-1002',
    studentId: 'std-6',
    studentName: 'B. Sri Lakshmi',
    rollNo: '25621A4202',
    timestamp: '2026-07-24 09:12 AM',
    subject: 'LA&C Vector Matrices',
    matchConfidence: 99.1,
    faceVectorDistance: 0.11,
    status: 'Present',
    method: 'Facial Scanner',
  },
  {
    id: 'log-1004',
    studentId: 'std-18',
    studentName: 'B. Divya Vani',
    rollNo: '25621A4213',
    timestamp: '2026-07-24 09:08 AM',
    subject: 'Engineering Physics',
    matchConfidence: 99.6,
    faceVectorDistance: 0.06,
    status: 'Present',
    method: 'Facial Scanner',
  },
  {
    id: 'log-1005',
    studentId: 'std-28',
    studentName: 'P. Gowtham',
    rollNo: '25621A4223',
    timestamp: '2026-07-24 09:11 AM',
    subject: 'Engineering Drawing (ED)',
    matchConfidence: 98.9,
    faceVectorDistance: 0.13,
    status: 'Present',
    method: 'Facial Scanner',
  },
  {
    id: 'log-1006',
    studentId: 'std-10',
    studentName: 'C. Anusha',
    rollNo: '25621A4205',
    timestamp: '2026-07-24 09:10 AM',
    subject: 'Basic Electrical & Electronics (BEEE)',
    matchConfidence: 98.2,
    faceVectorDistance: 0.17,
    status: 'Present',
    method: 'Facial Scanner',
  },
];

export const SUBJECT_COURSES: SubjectCourse[] = [
  {
    id: 'sub-1',
    code: 'CS201',
    name: 'Programming Essentials (Python)',
    faculty: 'Dr. K. S. Ramanujan',
    totalClasses: 25,
    avgAttendancePct: 88.5,
    avgScore: 82.4,
  },
  {
    id: 'sub-2',
    code: 'MA202',
    name: 'Linear Algebra & Vector Matrices',
    faculty: 'Prof. S. R. Viswanathan',
    totalClasses: 22,
    avgAttendancePct: 84.1,
    avgScore: 78.9,
  },
  {
    id: 'sub-3',
    code: 'CS203',
    name: 'Data Structures & Algorithms',
    faculty: 'Dr. Anita Banerjee',
    totalClasses: 24,
    avgAttendancePct: 81.0,
    avgScore: 75.3,
  },
  {
    id: 'sub-4',
    code: 'AI204',
    name: 'Computer Vision & Face Embeddings',
    faculty: 'Dr. M. Chidambaram',
    totalClasses: 20,
    avgAttendancePct: 89.2,
    avgScore: 84.1,
  },
  {
    id: 'sub-5',
    code: 'CS205',
    name: 'Cloud Infrastructure & Analytics',
    faculty: 'Prof. David Thorne',
    totalClasses: 22,
    avgAttendancePct: 83.7,
    avgScore: 79.5,
  },
];

// University Mini-Project Subject Requirements (Derived from uploaded R23 syllabus image)
export const PROJECT_SUBJECT_MODULES: ProjectSubjectModule[] = [
  {
    subjectName: 'Programming in Python',
    academicContext: 'Sem-I Core Foundation',
    keyTopics: ['Control Flow', 'Functions', 'File I/O', 'Pandas & NumPy DataFrames'],
    projectRole: 'Automates attendance extraction, processes CSV logs, computes Pearson correlation matrices, and builds visual statistics.',
    practicalApplication: 'Reads face detection timestamp logs and maps attendance counters to grade dataframes.',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    subjectName: 'Linear Algebra & Vector Spaces',
    academicContext: 'Sem-I & Sem-II Mathematics',
    keyTopics: ['128-D Vector Representations', 'Matrices', 'Euclidean Distance', 'Cosine Similarity Dot Products'],
    projectRole: 'Represents facial landmark features as 128-dimensional vectors and performs matrix operations for face identity matching.',
    practicalApplication: 'Computes distance $d = \\sqrt{\\sum (u_i - v_i)^2}$ to match scanned face embeddings with stored student vectors.',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
  {
    subjectName: 'Data Structures',
    academicContext: 'Sem-II Core Curriculum',
    keyTopics: ['Dynamic Arrays', 'Hash Tables / Dictionaries', 'Sorting Algorithms', 'Queue Buffer'],
    projectRole: 'Stores student metadata in hash maps for $O(1)$ lookup, sorts leaderboard ranks by attendance percentage.',
    practicalApplication: 'Organizes time-series attendance logs using queues and maintains student records in binary search trees / dynamic arrays.',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  },
  {
    subjectName: 'Computer Vision & Face AI',
    academicContext: 'Applied Specialization',
    keyTopics: ['OpenCV Haar Cascade / HOG', 'Facial Landmark Detection', 'Deep Metric Learning', 'CNN Embeddings'],
    projectRole: 'Captures live webcam feed, crops face ROI, extracts landmark keypoints, and converts features into spatial embeddings.',
    practicalApplication: 'Live bounding box tracking and face detection in camera feeds.',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
  {
    subjectName: 'Cloud & Database Management',
    academicContext: 'System Architecture Requirement',
    keyTopics: ['Relational & NoSQL Schema', 'Serverless REST APIs', 'Cloud Analytics Pipeline', 'Security Rules'],
    projectRole: 'Persists attendance logs, student profiles, and assessment scores across cloud instances securely.',
    practicalApplication: 'Real-time synchronization between edge camera node and analytics dashboard.',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
];

export const CLOUD_ARCH_LAYERS: CloudArchLayer[] = [
  {
    id: 'arch-1',
    layerName: '1. Edge Capture Node',
    techStack: ['Webcam / IP Camera', 'OpenCV / MediaPipe', 'Canvas HUD Overlay'],
    description: 'Captures video stream at 30 FPS, detects faces using Haar/HOG, crops ROI, and computes 128D landmark embedding vector.',
    iconName: 'Camera',
    dataFlow: 'Raw Video Frame -> Face Vector (128 Floats)',
  },
  {
    id: 'arch-2',
    layerName: '2. Vector Recognition Engine',
    techStack: ['NumPy Vector Math', 'Linear Algebra Cosine/Euclidean Engine', 'Threshold Matching'],
    description: 'Compares scanned face vector against registered student vector database using matrix distance operations.',
    iconName: 'Cpu',
    dataFlow: '128D Vector -> Match Candidate (Student ID + Confidence %)',
  },
  {
    id: 'arch-3',
    layerName: '3. Cloud Database & API Gateway',
    techStack: ['Express.js Server', 'REST API Routes', 'Firestore / PostgreSQL DB'],
    description: 'Receives authenticated attendance event, writes time-stamped log, updates student total class attendance counter.',
    iconName: 'Database',
    dataFlow: 'Attendance Log Payload -> Persistent Database Table',
  },
  {
    id: 'arch-4',
    layerName: '4. AI Correlation & LLM Analytics',
    techStack: ['Google Gemini 3.6 Flash', 'Pandas Correlation Engine', 'Pearson Matrix Calculator'],
    description: 'Analyzes student attendance trend vs academic marks, calculates correlation coefficient $r$, flags at-risk students.',
    iconName: 'Sparkles',
    dataFlow: 'Attendance & Grade History -> Natural Language AI Diagnostic Report',
  },
  {
    id: 'arch-5',
    layerName: '5. Real-Time Dashboard UI',
    techStack: ['React 19', 'Recharts Visualizer', 'Tailwind CSS & Motion'],
    description: 'Renders interactive scatter plots, grade breakdown charts, risk alerts, and student management tables.',
    iconName: 'BarChart3',
    dataFlow: 'Aggregated Metrics -> Dynamic Interactive UI',
  },
];

export const MOCK_PYTHON_MINI_PROJECT_CODE = `# ==============================================================================
# PROJECT 17: SMART ATTENDANCE & PERFORMANCE ANALYZER (DESKTOP GUI)
# Stack: Python 3, Tkinter GUI, OpenCV (cv2), PIL, Pandas, Matplotlib, NumPy
# R23 Alignment: Sem-I Programming + Sem-II Data Structures + Linear Algebra
#
# PIP DEPENDENCIES:
#   pip install opencv-python pillow pandas matplotlib numpy
# ==============================================================================

import os
import csv
import time
import math
import datetime
import numpy as np
import pandas as pd
import cv2
from PIL import Image, ImageTk

import tkinter as tk
from tkinter import ttk, messagebox

import matplotlib
matplotlib.use("TkAgg")
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
import matplotlib.pyplot as plt

# ------------------------------------------------------------------------------
# 1. DATA STRUCTURES & STUDENT DATABASE (R23 Sem-I & Sem-II Records)
# ------------------------------------------------------------------------------
STUDENT_DATABASE = [
    {
        'rollNo': '25621A4201',
        'name': 'P. Sai Teja',
        'dept': 'CSE',
        'vector': [0.18, 0.41, -0.20, 0.85, 0.30, -0.08, 0.72, 0.09],
        'lac': 78, 'physics': 75, 'ip': 80, 'ed': 70, 'beee': 72,
        'attendance_pct': 78.0, 'total_classes': 68, 'attended': 53
    },
    {
        'rollNo': '25621A4202',
        'name': 'B. Sri Lakshmi',
        'dept': 'CSE',
        'vector': [0.05, 0.50, -0.30, 0.92, 0.40, -0.05, 0.82, 0.02],
        'lac': 96, 'physics': 94, 'ip': 98, 'ed': 90, 'beee': 95,
        'attendance_pct': 97.0, 'total_classes': 68, 'attended': 66
    }
]

# ------------------------------------------------------------------------------
# 2. LINEAR ALGEBRA VECTOR EMBEDDINGS & DISTANCE METRICS
# ------------------------------------------------------------------------------
def euclidean_distance(vec1, vec2):
    """Calculates Euclidean Distance ||u - v|| = sqrt(sum((u_i - v_i)^2))."""
    u = np.array(vec1, dtype=float)
    v = np.array(vec2, dtype=float)
    dist = np.linalg.norm(u - v)
    confidence = max(0.0, min(100.0, (1.0 - dist / 2.0) * 100))
    return dist, confidence

def custom_bubble_sort_by_attendance(student_list):
    """Sorting algorithm (Data Structures) to order students by attendance %."""
    arr = list(student_list)
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j]['attendance_pct'] < arr[j+1]['attendance_pct']:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# ------------------------------------------------------------------------------
# 3. TKINTER DESKTOP APPLICATION CLASS
# ------------------------------------------------------------------------------
class SmartAttendanceApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Project 17: Smart Attendance & Performance Analyzer (R23)")
        self.root.geometry("1280x760")
        self.root.configure(bg="#0f172a") # Dark Slate Background

        # OpenCV Camera Initialization
        self.cap = cv2.VideoCapture(0)
        self.face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )

        # Logging CSV File Setup
        self.csv_file = "attendance_log.csv"
        self.init_csv_file()

        # Session Log Cache
        self.logged_roll_nos = set()

        # UI Components Setup
        self.setup_ui()

        # Start Non-Blocking Video Loop
        self.update_frame()

    def init_csv_file(self):
        if not os.path.exists(self.csv_file):
            with open(self.csv_file, mode='w', newline='') as f:
                writer = csv.writer(f)
                writer.writerow(['Timestamp', 'RollNo', 'Name', 'Department', 'AttendancePct', 'Status'])

    def setup_ui(self):
        # Header Bar
        header = tk.Frame(self.root, bg="#1e293b", height=60)
        header.pack(fill=tk.X, side=tk.TOP)

        title_lbl = tk.Label(
            header, 
            text="🎓 SMART ATTENDANCE & PERFORMANCE ANALYZER", 
            font=("Segoe UI", 16, "bold"), 
            fg="#38bdf8", bg="#1e293b"
        )
        title_lbl.pack(side=tk.LEFT, padx=20, pady=12)

        subtitle_lbl = tk.Label(
            header, 
            text="Linear Algebra Vector Recognition • R23 Mid-Exam Analytics", 
            font=("Segoe UI", 10), 
            fg="#94a3b8", bg="#1e293b"
        )
        subtitle_lbl.pack(side=tk.RIGHT, padx=20, pady=15)

        # Main Layout Split (Left: Live Feed | Right: Dashboard)
        main_container = tk.Frame(self.root, bg="#0f172a")
        main_container.pack(fill=tk.BOTH, expand=True, padx=15, pady=15)

        # LEFT PANEL: Live Camera Feed
        left_panel = tk.LabelFrame(
            main_container, 
            text=" 📹 Live Facial Recognition Feed ", 
            font=("Segoe UI", 11, "bold"), 
            fg="#38bdf8", bg="#1e293b", bd=2, relief=tk.GROOVE
        )
        left_panel.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 10))

        # Tkinter Label for Rendering OpenCV Video Stream
        self.video_label = tk.Label(left_panel, bg="#000000")
        self.video_label.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)

        # Control Buttons under Camera
        btn_frame = tk.Frame(left_panel, bg="#1e293b")
        btn_frame.pack(fill=tk.X, padx=10, pady=(0, 10))

        self.btn_export = tk.Button(
            btn_frame, text="📥 Export CSV Log", font=("Segoe UI", 10, "bold"),
            bg="#0284c7", fg="#ffffff", activebackground="#0369a1",
            command=self.export_csv_alert, relief=tk.FLAT, padx=15, pady=6
        )
        self.btn_export.pack(side=tk.LEFT)

        self.status_bar = tk.Label(
            btn_frame, text="Status: Camera Active & Scanning...", 
            font=("Segoe UI", 9, "italic"), fg="#10b981", bg="#1e293b"
        )
        self.status_bar.pack(side=tk.RIGHT, pady=4)

        # RIGHT PANEL: Performance Analytics Dashboard
        right_panel = tk.LabelFrame(
            main_container, 
            text=" 📊 Performance Analytics & Correlation Dashboard ", 
            font=("Segoe UI", 11, "bold"), 
            fg="#38bdf8", bg="#1e293b", bd=2, relief=tk.GROOVE
        )
        right_panel.pack(side=tk.RIGHT, fill=tk.BOTH, expand=True)

        # Top Stats Box
        stats_frame = tk.Frame(right_panel, bg="#0f172a")
        stats_frame.pack(fill=tk.X, padx=10, pady=10)

        self.lbl_enrolled = self.create_metric_card(stats_frame, "Enrolled", len(STUDENT_DATABASE), "#0284c7", 0)
        self.lbl_present = self.create_metric_card(stats_frame, "Scanned Today", "0", "#10b981", 1)
        self.lbl_avg_attd = self.create_metric_card(stats_frame, "Avg Attd %", "81.2%", "#f59e0b", 2)

        # Embedded Matplotlib Chart (Correlation: Attendance vs Total Marks)
        chart_frame = tk.Frame(right_panel, bg="#1e293b")
        chart_frame.pack(fill=tk.BOTH, expand=True, padx=10, pady=5)
        self.render_embedded_chart(chart_frame)

        # Recent Log Table (Treeview Widget)
        log_frame = tk.LabelFrame(
            right_panel, text=" 📝 Live Attendance Audit Log ",
            font=("Segoe UI", 9, "bold"), fg="#cbd5e1", bg="#1e293b"
        )
        log_frame.pack(fill=tk.X, padx=10, pady=(5, 10))

        columns = ("time", "roll", "name", "status")
        self.tree = ttk.Treeview(log_frame, columns=columns, show="headings", height=5)
        self.tree.heading("time", text="Timestamp")
        self.tree.heading("roll", text="Roll No")
        self.tree.heading("name", text="Student Name")
        self.tree.heading("status", text="Status")

        self.tree.column("time", width=120)
        self.tree.column("roll", width=100)
        self.tree.column("name", width=160)
        self.tree.column("status", width=80)
        self.tree.pack(fill=tk.X, expand=True, padx=5, pady=5)

    def create_metric_card(self, parent, label, val, color, col_idx):
        card = tk.Frame(parent, bg="#1e293b", highlightbackground=color, highlightthickness=1)
        card.grid(row=0, column=col_idx, padx=5, sticky="ew")
        parent.grid_columnconfigure(col_idx, weight=1)

        tk.Label(card, text=label.upper(), font=("Segoe UI", 8, "bold"), fg="#94a3b8", bg="#1e293b").pack(pady=(4, 0))
        val_lbl = tk.Label(card, text=str(val), font=("Segoe UI", 13, "bold"), fg=color, bg="#1e293b")
        val_lbl.pack(pady=(0, 4))
        return val_lbl

    def render_embedded_chart(self, parent):
        fig, ax = plt.subplots(figsize=(5, 2.5), dpi=100)
        fig.patch.set_facecolor('#1e293b')
        ax.set_facecolor('#0f172a')

        # Data extraction
        attd = [s['attendance_pct'] for s in STUDENT_DATABASE]
        marks = [(s['lac'] + s['physics'] + s['ip'] + s['ed'] + s['beee']) for s in STUDENT_DATABASE]

        # Scatter plot
        ax.scatter(attd, marks, color='#38bdf8', s=50, edgecolors='#ffffff', alpha=0.9)
        
        # Trend line
        z = np.polyfit(attd, marks, 1)
        p = np.poly1d(z)
        ax.plot(attd, p(attd), color='#f43f5e', linestyle='--', linewidth=1.5, label='Trend Line')

        ax.set_title("Attendance % vs Academic Total Marks", color='#f8fafc', fontsize=9, fontweight='bold')
        ax.set_xlabel("Attendance %", color='#94a3b8', fontsize=8)
        ax.set_ylabel("Total Marks (out of 375)", color='#94a3b8', fontsize=8)
        ax.tick_params(colors='#94a3b8', labelsize=7)
        ax.grid(True, color='#334155', linestyle=':', alpha=0.6)
        
        fig.tight_layout()

        canvas = FigureCanvasTkAgg(fig, master=parent)
        canvas.draw()
        canvas.get_tk_widget().pack(fill=tk.BOTH, expand=True)

    def update_frame(self):
        """Non-blocking live video frame reader using window.after(10, update_frame)."""
        ret, frame = self.cap.read()
        if ret:
            # Flip frame horizontally for mirror display
            frame = cv2.flip(frame, 1)
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

            # OpenCV Face Detection
            faces = self.face_cascade.detectMultiScale(
                gray, scaleFactor=1.1, minNeighbors=5, minSize=(80, 80)
            )

            for (x, y, w, h) in faces:
                # Simulated face embedding vector extraction from cropped face box
                mock_scan_vec = [0.12, 0.44, -0.21, 0.86, 0.33, -0.10, 0.75, 0.06]

                matched_student = None
                best_confidence = 0.0

                for student in STUDENT_DATABASE:
                    dist, conf = euclidean_distance(mock_scan_vec, student['vector'])
                    if conf > 85.0 and conf > best_confidence:
                        best_confidence = conf
                        matched_student = student

                if matched_student:
                    name = matched_student['name']
                    roll = matched_student['rollNo']
                    color = (0, 255, 0) # Green for match
                    label_str = f"{name} ({best_confidence:.1f}%)"

                    # Auto-Log Attendance once per session
                    if roll not in self.logged_roll_nos:
                        self.log_attendance(matched_student)
                else:
                    color = (0, 0, 255) # Red for unknown
                    label_str = "Unknown Face"

                # Render Bounding Box and Name Overlay on OpenCV Frame
                cv2.rectangle(frame, (x, y), (x + w, y + h), color, 2)
                cv2.rectangle(frame, (x, y - 25), (x + w, y), color, cv2.FILLED)
                cv2.putText(frame, label_str, (x + 5, y - 7), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

            # Convert BGR OpenCV image to PIL Image and ImageTk for Tkinter Label
            cv2_image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            pil_image = Image.fromarray(cv2_image)
            pil_image = pil_image.resize((620, 440), Image.Resampling.LANCZOS)
            imgtk = ImageTk.PhotoImage(image=pil_image)

            self.video_label.imgtk = imgtk
            self.video_label.configure(image=imgtk)

        # Refresh loop every 10 milliseconds without blocking GUI
        self.root.after(10, self.update_frame)

    def log_attendance(self, student):
        self.logged_roll_nos.add(student['rollNo'])
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        # File I/O Append
        with open(self.csv_file, mode='a', newline='') as f:
            writer = csv.writer(f)
            writer.writerow([timestamp, student['rollNo'], student['name'], student['dept'], student['attendance_pct'], 'Present'])

        # UI Update
        self.tree.insert("", 0, values=(timestamp[11:], student['rollNo'], student['name'], "Present"))
        self.lbl_present.config(text=str(len(self.logged_roll_nos)))
        self.status_bar.config(text=f"Last Recorded: {student['name']} ({student['rollNo']})", fg="#10b981")

    def export_csv_alert(self):
        messagebox.showinfo("Export Successful", f"Attendance log saved to:\\n{os.path.abspath(self.csv_file)}")

    def __del__(self):
        if self.cap.isOpened():
            self.cap.release()

# ------------------------------------------------------------------------------
# MAIN EXECUTION ENTRY POINT
# ------------------------------------------------------------------------------
if __name__ == "__main__":
    root = tk.Tk()
    app = SmartAttendanceApp(root)
    root.mainloop()
`;

