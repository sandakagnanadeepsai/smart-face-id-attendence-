export type RiskStatus = 'At Risk' | 'Good Standing' | 'Top Performer';

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  gender?: 'M' | 'F';
  department: string;
  semester: string;
  email: string;
  avatar: string;
  faceVector: number[]; // 128-dimensional facial embedding vector
  attendancePct: number;
  gpa: number;
  overallGrade?: string;
  totalMarks?: number;
  percentage?: number;
  subjectScores: {
    programming: number; // IP_Test_Marks
    linearAlgebra: number; // LAC_Test_Marks
    dataStructures?: number;
    computerVision?: number;
    cloudAnalytics?: number;
    physics?: number; // Physics_Test_Marks
    engineeringDrawing?: number; // ED_Test_Marks
    beee?: number; // BEEE_Test_Marks
    [key: string]: number | undefined;
  };
  componentScores?: {
    lac: number;
    physics: number;
    ip: number;
    ed: number;
    beee: number;
  };
  totalClassesAttended: number;
  totalClassesHeld: number;
  riskStatus: RiskStatus;
  lastScanned?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  timestamp: string;
  subject: string;
  matchConfidence: number; // e.g. 98.4%
  faceVectorDistance: number; // Euclidean distance, e.g. 0.24
  status: 'Present' | 'Late' | 'Absent';
  method: 'Facial Scanner' | 'Manual Log' | 'Batch Scan' | 'Jumio Biometric Scanner' | 'InsightFace + Python API' | 'InsightFace Biometric Scanner';
}

export interface SubjectCourse {
  id: string;
  code: string;
  name: string;
  faculty: string;
  totalClasses: number;
  avgAttendancePct: number;
  avgScore: number;
}

export interface AICorrelationInsight {
  id: string;
  summary: string;
  correlationCoefficient: number;
  atRiskCount: number;
  keyFindings: string[];
  recommendations: string[];
  predictiveInsight: string;
  modelUsed: string;
  generatedAt: string;
}

export interface ProjectSubjectModule {
  subjectName: string;
  academicContext: string;
  keyTopics: string[];
  projectRole: string;
  practicalApplication: string;
  badgeColor: string;
}

export interface CloudArchLayer {
  id: string;
  layerName: string;
  techStack: string[];
  description: string;
  iconName: string;
  dataFlow: string;
}

export interface ToastAlert {
  id: string;
  type: 'gmail_sent' | 'gmail_warning' | 'system_alert';
  title: string;
  message: string;
  student?: Student;
  emailRecipient?: string;
  attendancePct?: number;
  timestamp: string;
  autoCloseDuration?: number;
}

