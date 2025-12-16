export interface Student {
  id: string;
  name: string;
  avatar: string;
  attendanceRate: number;
  averageGrade: number;
  status: 'active' | 'at-risk' | 'excellent' | 'withdrawn';
}

export interface GradeDistribution {
  range: string;
  count: number;
  fill?: string;
  [key: string]: any;
}

export interface AttendanceRecord {
  date: string;
  present: number;
  absent: number;
  late: number;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  specialty: string; // 'HC', 'TP-Elec', 'TP-Parv', 'Basica'
  instructor: string; // Used for display, can be same as headTeacher
  headTeacher: string; // Profesor Jefe specific field
  schedule: string;
  
  // Enrollment Stats
  initialEnrollment: number;
  finalEnrollment: number;
  withdrawnStudents: number;
  
  // Performance Stats
  passedStudents: number;
  failedStudents: number;
  
  // Averages
  averageClassGrade: number;
  averageAttendance: number;
  
  students: Student[];
  gradeDistribution: GradeDistribution[];
  attendanceHistory: AttendanceRecord[];
}

export interface DashboardStats {
  totalCourses: number;
  totalInitialStudents: number;
  totalFinalStudents: number;
  totalWithdrawn: number;
  globalRetentionRate: number;
  averageGlobalGrade: number;
  averageGlobalAttendance: number;
}