import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  GraduationCap, 
  TrendingUp, 
  Clock, 
  ChevronRight,
  Search,
  Bell,
  Menu,
  X,
  UserMinus,
  AlertTriangle,
  FileText,
  Baby,
  Accessibility,
  FileCheck,
  ShieldCheck,
  Award,
  AlertCircle,
  UserX,
  ClipboardList,
  Filter,
  ArrowRight,
  Languages,
  Calculator,
  Book,
  Wrench,
  Lightbulb
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ComposedChart
} from 'recharts';
import { MOCK_COURSES, GLOBAL_STATS, DEMOGRAPHIC_CASES, ARTICLE_7_CASES } from './constants';
import { Course, Student } from './types';

// --- Data Constants ---

const CRITICAL_SUBJECTS = [
    {
        rank: 1,
        subject: "Idioma Extranjero (Inglés)",
        icon: Languages,
        color: "red",
        level: "1° y 2° Medio (TP/HC), 3° Párv.",
        description: "Filtro principal. Mayor cantidad de notas rojas transversales.",
    },
    {
        rank: 2,
        subject: "Educación Matemática",
        icon: Calculator,
        color: "orange",
        level: "3° y 4° Medio HC, 1° y 2° Eléctrico",
        description: "Barrera principal en modalidad Científico-Humanista.",
    },
    {
        rank: 3,
        subject: "Nivel Básico (Colapso General)",
        icon: Book,
        color: "yellow",
        level: "7° y 8° Básico",
        description: "Lenguaje y Matemática con promedios críticos generalizados.",
    }
];

// --- Components ---

const StatCard = ({ title, value, subtext, icon: Icon, color, active = false }: { title: string, value: string | number, subtext?: string, icon: any, color: string, active?: boolean }) => (
  <div className={`bg-white p-4 md:p-6 rounded-2xl shadow-sm border flex items-center justify-between transition-all hover:shadow-md ${active ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-100'}`}>
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-xl md:text-2xl font-bold text-slate-800">{value}</h3>
      {subtext && <p className="text-xs mt-1 font-medium text-slate-400">{subtext}</p>}
    </div>
    <div className={`p-3 md:p-4 rounded-xl ${color} bg-opacity-10`}>
      <Icon className={`w-5 h-5 md:w-6 md:h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm p-3 md:p-4 rounded-xl shadow-xl border border-slate-200/60 text-xs md:text-sm ring-1 ring-slate-100 z-50 max-w-[200px] md:max-w-none">
        <p className="font-bold text-slate-800 mb-2 pb-2 border-b border-slate-100 truncate">{label}</p>
        <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4 md:gap-6">
                <div className="flex items-center gap-2 overflow-hidden">
                    <div 
                      className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full shadow-sm shrink-0" 
                      style={{ backgroundColor: entry.color || entry.fill }}
                    />
                    <span className="text-slate-500 font-medium truncate">{entry.name}</span>
                </div>
                <span className="font-bold text-slate-700 font-mono whitespace-nowrap">
                {entry.value}
                {String(entry.name).toLowerCase().includes('asistencia') || String(entry.name).includes('%') ? '%' : ''}
                </span>
            </div>
            ))}
        </div>
      </div>
    );
  }
  return null;
};

const CourseCard: React.FC<{ course: Course; onClick: () => void }> = ({ course, onClick }) => {
  const retentionRate = Math.round((course.finalEnrollment / course.initialEnrollment) * 100);
  
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-6 cursor-pointer hover:shadow-md transition-all hover:border-indigo-100 group relative overflow-hidden active:scale-[0.98] duration-150"
    >
      <div className={`absolute top-0 right-0 w-1.5 md:w-2 h-full ${
        course.averageClassGrade < 4.0 ? 'bg-red-500' : 
        course.averageClassGrade < 5.0 ? 'bg-yellow-500' : 'bg-green-500'
      }`}></div>

      <div className="flex justify-between items-start mb-4 pr-4">
        <div>
          <span className={`inline-block px-2 py-1 text-[10px] md:text-xs font-bold rounded-md mb-2 ${
            course.specialty === 'TP-Elec' ? 'bg-blue-100 text-blue-700' :
            course.specialty === 'TP-Parv' ? 'bg-pink-100 text-pink-700' :
            course.specialty === 'Básica' ? 'bg-orange-100 text-orange-700' :
            'bg-indigo-100 text-indigo-700'
          }`}>{course.code}</span>
          <h3 className="text-base md:text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight h-10 md:h-12 overflow-hidden line-clamp-2">{course.name}</h3>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 md:gap-4 border-t border-slate-50 pt-4">
        <div>
          <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Promedio</p>
          <p className={`text-base md:text-lg font-bold ${course.averageClassGrade < 4.0 ? 'text-red-600' : 'text-slate-700'}`}>
            {course.averageClassGrade}
          </p>
        </div>
        <div>
          <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Asistencia</p>
          <p className={`text-base md:text-lg font-bold ${course.averageAttendance < 50 ? 'text-red-600' : 'text-slate-700'}`}>
            {course.averageAttendance}%
          </p>
        </div>
        <div>
          <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Retención</p>
          <p className={`text-xs md:text-sm font-bold ${retentionRate < 60 ? 'text-red-500' : 'text-slate-600'}`}>
            {retentionRate}% ({course.finalEnrollment}/{course.initialEnrollment})
          </p>
        </div>
        <div>
           <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Reprobados</p>
           <p className={`text-xs md:text-sm font-bold ${course.failedStudents > course.passedStudents ? 'text-red-600' : 'text-slate-600'}`}>
             {course.failedStudents} Alumnos
           </p>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </button>
);

// --- Views ---

const DemographicsView = () => {
    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             <div className="bg-indigo-700 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">Análisis de Perfiles de Riesgo: Edad</h1>
                    <p className="text-indigo-100 text-sm md:text-lg leading-relaxed">
                        Existe una correlación directa entre la edad del estudiante y el tipo de riesgo académico.
                        Mientras los menores de edad presentan una crisis de <strong>asistencia</strong>, los adultos mayores enfrentan un mayor riesgo de <strong>deserción formal</strong>.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Profile: Minors */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border-l-8 border-red-500 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-red-100 rounded-full text-red-600">
                             <Baby className="w-8 h-8" />
                        </div>
                        <div>
                             <h3 className="text-lg md:text-xl font-bold text-slate-800">Menores de Edad (Menos de 18)</h3>
                             <p className="text-slate-500 text-sm">Nacidos 2008 - 2010</p>
                        </div>
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="bg-slate-50 p-4 rounded-xl">
                             <h4 className="font-bold text-slate-700 mb-2">Comportamiento Crítico</h4>
                             <p className="text-slate-600 text-sm">
                                 Permanecen matriculados pero no asisten. Se observa una "desvinculación de facto". 
                                 La reprobación es masiva y casi exclusivamente por inasistencia.
                             </p>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                             <span className="text-slate-500">Riesgo Principal:</span>
                             <span className="font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full text-xs md:text-sm">Reprobación por Inasistencia</span>
                        </div>
                    </div>
                </div>

                {/* Profile: Adults */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border-l-8 border-green-500 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-green-100 rounded-full text-green-600">
                             <Accessibility className="w-8 h-8" />
                        </div>
                        <div>
                             <h3 className="text-lg md:text-xl font-bold text-slate-800">Adultos Mayores (Más de 50)</h3>
                             <p className="text-slate-500 text-sm">Nacidos antes de 1974</p>
                        </div>
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="bg-slate-50 p-4 rounded-xl">
                             <h4 className="font-bold text-slate-700 mb-2">Comportamiento Crítico</h4>
                             <p className="text-slate-600 text-sm">
                                 Muestran asistencia casi perfecta cuando están activos, pero tienden a retirarse formalmente por razones externas (salud, trabajo, familia).
                             </p>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                             <span className="text-slate-500">Riesgo Principal:</span>
                             <span className="font-bold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full text-xs md:text-sm">Deserción Formal</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Case Studies Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800">Casos Representativos del Estudio</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead className="bg-slate-50 text-slate-500 font-medium text-xs uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Estudiante</th>
                                <th className="px-6 py-4">Grupo Etario</th>
                                <th className="px-6 py-4">Curso</th>
                                <th className="px-6 py-4">Asistencia</th>
                                <th className="px-6 py-4">Estado Final</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {DEMOGRAPHIC_CASES.map((student, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-700 whitespace-nowrap">{student.name}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                            student.type === 'minor' ? 'bg-red-100 text-red-700' : 
                                            student.type === 'adult' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                        }`}>{student.ageGroup}</span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{student.course}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`font-bold ${student.attendance < 85 ? 'text-red-500' : 'text-green-500'}`}>{student.attendance}%</span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${student.attendance < 85 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${student.attendance}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                            student.status === 'Reprobado' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                        }`}>{student.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const Article7View = () => {
    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             <div className="bg-rose-700 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">Análisis de Impacto: Artículo 7</h1>
                    <p className="text-rose-100 text-sm md:text-lg leading-relaxed">
                        Este grupo representa el "Borde del Abismo": estudiantes que aprobaron académicamente pero que estuvieron a punto de reprobar por inasistencia.
                        Fueron salvados por la discrecionalidad del Artículo 7, pero representan un <strong>riesgo latente</strong> para el próximo año.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                 <StatCard 
                    title="Total Estudiantes Art. 7" 
                    value={ARTICLE_7_CASES.length} 
                    icon={ShieldCheck} 
                    color="bg-rose-500"
                    subtext="Promovidos excepcionalmente"
                />
                 <StatCard 
                    title="Asistencia Promedio" 
                    value="64%" 
                    icon={UserMinus} 
                    color="bg-orange-500"
                    subtext="Muy por debajo del 85% requerido"
                />
                 <StatCard 
                    title="Riesgo 2024" 
                    value="Alto" 
                    icon={AlertTriangle} 
                    color="bg-red-500"
                    subtext="Alta probabilidad de reincidencia"
                />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Listado de Estudiantes Promovidos por Artículo 7</h3>
                    <div className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full whitespace-nowrap">
                        Ordenado por % Asistencia (Descendente)
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead className="bg-slate-50 text-slate-500 font-medium text-xs uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Estudiante</th>
                                <th className="px-6 py-4">Curso</th>
                                <th className="px-6 py-4">Asistencia Real</th>
                                <th className="px-6 py-4">Déficit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {ARTICLE_7_CASES.map((student, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-700 whitespace-nowrap">{student.name}</td>
                                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{student.course}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-orange-600">{student.attendance}%</span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full bg-orange-500" style={{ width: `${student.attendance}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-red-500 font-medium">-{85 - student.attendance}%</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

const CriticalFocusView = () => {
    // Calculo de Desertores: Estado 'at-risk' (Reprobado) y Asistencia < 50%
    const desertores = useMemo(() => {
        return MOCK_COURSES.flatMap(c => 
            c.students.map(s => ({...s, courseName: c.name, courseCode: c.code}))
        ).filter(s => s.status === 'at-risk' && s.attendanceRate < 50)
        .sort((a, b) => a.attendanceRate - b.attendanceRate);
    }, []);

    // Agrupación por curso para el panel resumen
    const desertoresByCourse = useMemo(() => {
        const stats = MOCK_COURSES.map(c => {
            const courseDesertores = c.students.filter(s => s.status === 'at-risk' && s.attendanceRate < 50);
            return {
                code: c.code,
                name: c.name,
                count: courseDesertores.length,
                total: c.finalEnrollment,
                percentage: c.finalEnrollment > 0 ? Math.round((courseDesertores.length / c.finalEnrollment) * 100) : 0
            };
        }).filter(c => c.count > 0).sort((a, b) => b.percentage - a.percentage);
        return stats;
    }, []);

    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             <div className="bg-gradient-to-r from-red-600 to-rose-700 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">Foco Crítico: Deserción Real</h1>
                    <p className="text-red-100 text-sm md:text-lg leading-relaxed">
                        Análisis de alumnos reprobados con asistencia crítica ({'<'} 50%).
                        Representan una desvinculación de facto del sistema escolar.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <AlertCircle className="w-5 h-5 text-red-600" />
                            <h3 className="text-lg font-bold text-slate-800">Detalle de Casos Críticos</h3>
                        </div>
                        <p className="text-slate-500 text-sm">Alumnos con riesgo inminente de abandono escolar.</p>
                    </div>
                    <div className="bg-red-50 px-4 py-2 rounded-lg border border-red-100 shadow-sm flex items-center gap-3">
                        <span className="text-xs font-bold text-red-400 uppercase">Total Detectados</span>
                        <span className="text-xl md:text-2xl font-bold text-red-700">{desertores.length}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3">
                    {/* Summary by Course Table */}
                    <div className="lg:col-span-1 border-r border-slate-100 bg-slate-50/50 p-4 md:p-6">
                        <h4 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center gap-2">
                            Impacto por Curso
                        </h4>
                        <div className="space-y-3">
                            {desertoresByCourse.map(stat => (
                                <div key={stat.code} className="group">
                                    <div className="flex justify-between items-center mb-1 text-sm">
                                        <span className="font-medium text-slate-700">{stat.code}</span>
                                        <span className="font-bold text-red-600">{stat.percentage}% <span className="text-slate-400 font-normal">({stat.count})</span></span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                                        <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${stat.percentage}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Detailed List */}
                    <div className="lg:col-span-2 bg-white p-0">
                        <div className="px-4 md:px-6 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                            <h4 className="text-xs font-bold text-slate-500 uppercase">Nómina Detallada</h4>
                        </div>
                        <div className="overflow-y-auto max-h-[500px]">
                            <table className="w-full text-left text-sm min-w-[500px]">
                                <thead className="bg-slate-50 text-slate-500 font-medium text-xs uppercase sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-2 border-b border-slate-100">Estudiante</th>
                                        <th className="px-6 py-2 border-b border-slate-100">Curso</th>
                                        <th className="px-6 py-2 border-b border-slate-100 text-center">Asist.</th>
                                        <th className="px-6 py-2 border-b border-slate-100 text-center">Estado</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {desertores.map((student) => (
                                        <tr key={student.id} className="hover:bg-red-50 transition-colors">
                                            <td className="px-6 py-3 font-medium text-slate-700 whitespace-nowrap">{student.name}</td>
                                            <td className="px-6 py-3 text-slate-500 text-xs whitespace-nowrap">{student.courseCode}</td>
                                            <td className="px-6 py-3 text-center">
                                                <span className="inline-flex items-center justify-center w-8 h-6 bg-red-100 text-red-700 rounded font-bold text-xs">
                                                    {student.attendanceRate}%
                                                </span>
                                            </td>
                                            <td className="px-6 py-3 text-center">
                                                <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full border border-red-100">REPROBADO</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CriticalSubjectsView = () => {
    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-xl md:text-3xl font-bold mb-3 md:mb-4">Análisis de Asignaturas Críticas</h1>
                    <p className="text-amber-100 text-sm md:text-lg leading-relaxed">
                        Detección de "Filtros Académicos" y barreras de aprobación.
                        Focalización en Inglés y Matemáticas como cuellos de botella estructurales.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            {/* NEW TABLE SECTION */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800">1. Resumen Global de Reprobación en Asignaturas Críticas</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Asignatura Crítica</th>
                                <th className="px-6 py-4 text-center">Alumnos Evaluados*</th>
                                <th className="px-6 py-4 text-center">Cantidad de Reprobados ({'<'} 4.0)</th>
                                <th className="px-6 py-4 text-center">% de Reprobación Global</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm md:text-base">
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-700 flex items-center gap-2">
                                    <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg">
                                        <Calculator className="w-4 h-4" />
                                    </div>
                                    Educación Matemática
                                </td>
                                <td className="px-6 py-4 text-center text-slate-600">136</td>
                                <td className="px-6 py-4 text-center text-red-600 font-bold bg-red-50/50">39</td>
                                <td className="px-6 py-4 text-center font-bold text-slate-800">28,7%</td>
                            </tr>
                             <tr className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-700 flex items-center gap-2">
                                     <div className="p-1.5 bg-red-100 text-red-600 rounded-lg">
                                        <Languages className="w-4 h-4" />
                                    </div>
                                    Idioma Extranjero (Inglés)
                                </td>
                                <td className="px-6 py-4 text-center text-slate-600">107</td>
                                <td className="px-6 py-4 text-center text-red-600 font-bold bg-red-50/50">32</td>
                                <td className="px-6 py-4 text-center font-bold text-slate-800">29,9%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="p-4 bg-amber-50/50 border-t border-slate-100">
                    <p className="text-xs text-slate-500 italic flex items-start gap-1">
                        <span className="font-bold">*Nota:</span> 
                        El universo de Inglés es menor (107) porque esta asignatura no se imparte o no se evalúa en la columna principal en 4° Medio TP ni en 7°/8° Básico
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                 <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h4 className="font-bold text-slate-800 flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-slate-500" />
                        Detalles Cualitativos
                    </h4>
                 </div>

                 <div className="divide-y divide-slate-100">
                    {CRITICAL_SUBJECTS.map((item, idx) => (
                         <div key={idx} className="p-6 md:p-8 hover:bg-slate-50/50 transition-colors">
                             <div className="flex flex-col gap-4">
                                 <div className="flex items-center gap-3 mb-2">
                                     <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${item.color === 'red' ? 'bg-red-100 text-red-700' : item.color === 'orange' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                         Ranking #{item.rank}
                                     </span>
                                     <h5 className="text-lg font-bold text-slate-800">{item.subject}</h5>
                                 </div>
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                         <p className="text-xs font-bold text-slate-400 uppercase mb-1 flex items-center gap-2">
                                             <Users className="w-3 h-3" /> Nivel con más problemas
                                         </p>
                                         <p className="text-sm font-medium text-slate-700">{item.level}</p>
                                     </div>
                                     <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                          <p className="text-xs font-bold text-slate-400 uppercase mb-1 flex items-center gap-2">
                                              <FileText className="w-3 h-3" /> Observación
                                          </p>
                                          <p className="text-sm text-slate-600 italic">"{item.description}"</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                    ))}
                 </div>
                 
                 {/* Footer Conclusion */}
                 <div className="bg-indigo-50 p-6 border-t border-indigo-100 flex items-start gap-4">
                    <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                         <Lightbulb className="w-6 h-6" />
                    </div>
                    <div>
                        <h5 className="text-base font-bold text-indigo-900 mb-1">Conclusión Pedagógica</h5>
                        <p className="text-sm text-indigo-800 leading-relaxed">
                            Si la institución desea mejorar sus indicadores de aprobación académica, la intervención prioritaria debe focalizarse en el departamento de <strong>Inglés</strong> y <strong>Matemáticas</strong>, ya que constituyen los "cuellos de botella" académicos estructurales donde reprueban incluso los estudiantes con buena asistencia.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const StudentsView = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [attendanceFilter, setAttendanceFilter] = useState('all');
  
    const allStudents = useMemo(() => {
      return MOCK_COURSES.flatMap(c => c.students.map(s => ({
        ...s,
        courseCode: c.code,
        courseName: c.name
      })));
    }, []);
  
    const filteredStudents = useMemo(() => {
      return allStudents.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              student.courseCode.toLowerCase().includes(searchTerm.toLowerCase());
        
        let matchesStatus = true;
        if (statusFilter !== 'all') {
            if (statusFilter === 'active') matchesStatus = student.status === 'active' || student.status === 'excellent';
            else matchesStatus = student.status === statusFilter;
        }

        let matchesAttendance = true;
        if (attendanceFilter !== 'all') {
            if (attendanceFilter === 'high') matchesAttendance = student.attendanceRate >= 85;
            else if (attendanceFilter === 'medium') matchesAttendance = student.attendanceRate >= 50 && student.attendanceRate < 85;
            else if (attendanceFilter === 'low') matchesAttendance = student.attendanceRate < 50;
        }
        
        return matchesSearch && matchesStatus && matchesAttendance;
      });
    }, [allStudents, searchTerm, statusFilter, attendanceFilter]);
  
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-800">Directorio de Estudiantes</h1>
          <p className="text-sm md:text-base text-slate-500">Búsqueda global y filtrado de alumnos</p>
        </div>
  
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
            <div className="p-4 md:p-6 border-b border-slate-50 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-slate-50/50">
               <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                  <div className="relative flex-1 sm:flex-initial w-full sm:w-64">
                     <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                     <input 
                        type="text" 
                        placeholder="Buscar por nombre o curso..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                     />
                  </div>
                  <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
                      <select 
                          value={statusFilter}
                          onChange={(e: any) => setStatusFilter(e.target.value)}
                          className="flex-1 sm:flex-none px-3 py-2 bg-white border border-slate-200 rounded-lg text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                          <option value="all">Estado: Todos</option>
                          <option value="active">Promovidos</option>
                          <option value="at-risk">Reprobados</option>
                          <option value="withdrawn">Retirados</option>
                      </select>
                      <select 
                          value={attendanceFilter}
                          onChange={(e: any) => setAttendanceFilter(e.target.value)}
                          className="flex-1 sm:flex-none px-3 py-2 bg-white border border-slate-200 rounded-lg text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                          <option value="all">Asistencia: Todas</option>
                          <option value="high">Alta ({'>'}= 85%)</option>
                          <option value="medium">Media (50% - 84%)</option>
                          <option value="low">Baja ({'<'} 50%)</option>
                      </select>
                  </div>
              </div>
               <div className="text-xs md:text-sm text-slate-500 font-medium">
                  Mostrando {filteredStudents.length} estudiantes
               </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="px-4 py-3 md:px-6 md:py-4">Estudiante</th>
                    <th className="px-4 py-3 md:px-6 md:py-4">Curso</th>
                    <th className="px-4 py-3 md:px-6 md:py-4">Asistencia</th>
                    <th className="px-4 py-3 md:px-6 md:py-4">Nota</th>
                    <th className="px-4 py-3 md:px-6 md:py-4">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredStudents.map(student => (
                    <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 md:px-6 md:py-4">
                         <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0
                                  ${student.status === 'withdrawn' ? 'bg-slate-300' : 
                                    student.status === 'at-risk' ? 'bg-red-400' : 'bg-indigo-500'}
                              `}>
                                  {student.name.charAt(0)}
                              </div>
                              <span className={`font-medium text-sm ${student.status === 'withdrawn' ? 'text-slate-400' : 'text-slate-700'} whitespace-nowrap`}>
                                  {student.name}
                              </span>
                          </div>
                      </td>
                      <td className="px-4 py-3 md:px-6 md:py-4 text-xs font-semibold text-slate-500 whitespace-nowrap">{student.courseCode}</td>
                      <td className="px-4 py-3 md:px-6 md:py-4">
                           {student.status === 'withdrawn' ? <span className="text-xs text-slate-400">N/A</span> : 
                           <span className={`text-xs font-bold ${student.attendanceRate < 50 ? 'text-red-600' : 'text-slate-600'}`}>{student.attendanceRate}%</span>}
                      </td>
                       <td className="px-4 py-3 md:px-6 md:py-4 font-bold text-slate-700">{student.averageGrade > 0 ? student.averageGrade.toFixed(1) : '-'}</td>
                       <td className="px-4 py-3 md:px-6 md:py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              student.status === 'excellent' ? 'bg-green-100 text-green-800' :
                              student.status === 'at-risk' ? 'bg-red-100 text-red-800' :
                              student.status === 'withdrawn' ? 'bg-slate-100 text-slate-500' :
                              'bg-blue-100 text-blue-800'
                          }`}>
                              {student.status === 'at-risk' ? 'Reprobado' : 
                              student.status === 'excellent' ? 'Promovido' : 
                              student.status === 'withdrawn' ? 'Retirado' : 'Promovido'}
                          </span>
                       </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </div>
      </div>
    )
  }

const RetentionView = () => {
    const sortedCourses = useMemo(() => {
        return [...MOCK_COURSES].sort((a, b) => {
            const rateA = (a.withdrawnStudents / a.initialEnrollment);
            const rateB = (b.withdrawnStudents / b.initialEnrollment);
            return rateB - rateA;
        });
    }, []);

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-800">Informe de Retención Escolar</h1>
                <p className="text-sm md:text-base text-slate-500">Análisis detallado de matrícula y deserción</p>
            </div>
            
            <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Comparativa de Matrícula vs Retiros (Ordenado por Deserción)</h3>
                <div className="h-80 md:h-96">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sortedCourses} layout="vertical" margin={{ left: 80, right: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#f1f5f9" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="code" type="category" width={80} tick={{fontSize: 10, fill: '#64748b'}} />
                            <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
                            <Legend />
                            <Bar name="Matrícula Final" dataKey="finalEnrollment" stackId="a" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                            <Bar name="Retirados" dataKey="withdrawnStudents" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50">
                    <h4 className="font-bold text-slate-700">Detalle por Curso</h4>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-4 py-3 md:px-6 md:py-4">Curso</th>
                                <th className="px-4 py-3 md:px-6 md:py-4">Matrícula Inicial</th>
                                <th className="px-4 py-3 md:px-6 md:py-4">Retirados</th>
                                <th className="px-4 py-3 md:px-6 md:py-4">Tasa Deserción</th>
                                <th className="px-4 py-3 md:px-6 md:py-4">Impacto</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {sortedCourses.map(course => {
                                const dropoutRate = ((course.withdrawnStudents / course.initialEnrollment) * 100).toFixed(1);
                                return (
                                    <tr key={course.id} className="hover:bg-slate-50">
                                        <td className="px-4 py-3 md:px-6 md:py-4">
                                            <p className="font-bold text-slate-700">{course.code}</p>
                                            <p className="text-xs text-slate-500 truncate w-32 md:w-48">{course.name}</p>
                                        </td>
                                        <td className="px-4 py-3 md:px-6 md:py-4 font-medium">{course.initialEnrollment}</td>
                                        <td className="px-4 py-3 md:px-6 md:py-4 text-red-600 font-bold">{course.withdrawnStudents}</td>
                                        <td className="px-4 py-3 md:px-6 md:py-4">{dropoutRate}%</td>
                                        <td className="px-4 py-3 md:px-6 md:py-4 w-1/3">
                                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${parseFloat(dropoutRate) > 40 ? 'bg-red-600' : parseFloat(dropoutRate) > 20 ? 'bg-orange-500' : 'bg-green-500'}`} style={{width: `${dropoutRate}%`}}></div>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// Updated Dashboard to include original banners + new "Foco Crítico" section
const DashboardView = ({ onNavigate }: { onNavigate: (view: any) => void }) => {
    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
            {/* 1. Original Banners (Restored) */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
                 {/* Age Analysis Banner */}
                 <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-lg md:text-xl font-bold leading-tight">Análisis por Edad</h2>
                            <div className="flex gap-2">
                                <Baby className="w-6 h-6 opacity-80" />
                            </div>
                        </div>
                        <p className="text-indigo-100 mb-6 text-sm">
                            Correlación crítica: Edad vs Riesgo (Deserción vs Inasistencia).
                        </p>
                        <button 
                            onClick={() => onNavigate('demographics')}
                            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl font-medium hover:bg-white hover:text-indigo-600 transition-all flex items-center gap-2 text-sm"
                        >
                            Ver informe <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    {/* Decorative Background */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-10 transition-opacity"></div>
                 </div>

                 {/* Article 7 Banner */}
                 <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-lg md:text-xl font-bold leading-tight">Promoción (Art. 7)</h2>
                            <ShieldCheck className="w-6 h-6 opacity-80" />
                        </div>
                        <p className="text-teal-50 mb-6 text-sm">
                            Detalle de alumnos promovidos con asistencia crítica ({'<'} 85%).
                        </p>
                        <button 
                             onClick={() => onNavigate('article7')}
                             className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl font-medium hover:bg-white hover:text-teal-600 transition-all flex items-center gap-2 text-sm"
                        >
                            Ver Nómina <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    {/* Decorative Background */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-10 transition-opacity"></div>
                 </div>

                 {/* Critical Subjects Banner */}
                 <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-lg md:text-xl font-bold leading-tight">Asignaturas Críticas</h2>
                            <ClipboardList className="w-6 h-6 opacity-80" />
                        </div>
                        <p className="text-amber-100 mb-6 text-sm">
                             Detección de "Filtros Académicos" y barreras de aprobación.
                        </p>
                        <button 
                             onClick={() => onNavigate('critical_subjects')}
                             className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl font-medium hover:bg-white hover:text-orange-600 transition-all flex items-center gap-2 text-sm"
                        >
                            Ver Detalles <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    {/* Decorative Background */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-10 transition-opacity"></div>
                 </div>

                 {/* Critical Focus Banner (NEW) */}
                 <div className="bg-gradient-to-r from-red-600 to-rose-700 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-lg md:text-xl font-bold leading-tight">Foco Crítico</h2>
                            <AlertCircle className="w-6 h-6 opacity-80" />
                        </div>
                        <p className="text-red-100 mb-6 text-sm">
                            Deserción Real (Asistencia {'<'} 50%). Desvinculación de facto.
                        </p>
                        <button 
                             onClick={() => onNavigate('critical_focus')}
                             className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl font-medium hover:bg-white hover:text-rose-600 transition-all flex items-center gap-2 text-sm"
                        >
                            Ver Reporte <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    {/* Decorative Background */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-10 transition-opacity"></div>
                 </div>
            </div>

            {/* 2. Standard Stats Row (Restored from Original) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard 
                    title="Matrícula Inicial" 
                    value={GLOBAL_STATS.totalInitialStudents} 
                    subtext={`Final: ${GLOBAL_STATS.totalFinalStudents} Estudiantes`}
                    icon={Users} 
                    color="bg-blue-500" 
                />
                <StatCard 
                    title="Retención Global" 
                    value={`${GLOBAL_STATS.globalRetentionRate}%`} 
                    subtext={`Total de retirados: ${GLOBAL_STATS.totalWithdrawn}`}
                    icon={UserMinus} 
                    color="bg-red-500" 
                />
                <StatCard 
                    title="Promedio General" 
                    value={GLOBAL_STATS.averageGlobalGrade} 
                    subtext="Escala 1.0 a 7.0"
                    icon={GraduationCap} 
                    color="bg-green-500" 
                />
                <StatCard 
                    title="Asistencia Media" 
                    value={`${GLOBAL_STATS.averageGlobalAttendance}%`} 
                    subtext="Crítico en Ciclo Inicial"
                    icon={Clock} 
                    color="bg-purple-500" 
                />
            </div>

            {/* 5. Demographic Summary Section */}
            <div className="bg-indigo-50 rounded-2xl border border-indigo-100 overflow-hidden shadow-sm">
                <div className="p-4 md:p-6 border-b border-indigo-100 flex justify-between items-center bg-indigo-50/50">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-indigo-600" />
                        <h3 className="text-lg font-bold text-indigo-900">Resumen Demográfico</h3>
                    </div>
                     <button 
                        onClick={() => onNavigate('demographics')}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                    >
                        Ver Detalles <ArrowRight className="w-3 h-3" />
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-indigo-100">
                    {/* Minors */}
                    <div className="p-4 md:p-6 bg-white/60">
                         <div className="flex items-center gap-3 mb-4">
                             <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                                 <Baby className="w-5 h-5" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-slate-800">Menores ({'<'} 18 años)</h4>
                                 <p className="text-xs text-slate-500">Educación Básica y TP Inicial</p>
                             </div>
                         </div>
                         <div className="space-y-3">
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-slate-600">Riesgo Principal</span>
                                 <span className="font-bold text-red-500 bg-red-50 px-2 py-1 rounded">Inasistencia</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-slate-600">Tendencia</span>
                                 <span className="font-medium text-slate-800">Desvinculación tácita</span>
                             </div>
                         </div>
                    </div>

                    {/* Adults */}
                    <div className="p-4 md:p-6 bg-white/60">
                         <div className="flex items-center gap-3 mb-4">
                             <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                                 <Accessibility className="w-5 h-5" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-slate-800">Adultos ({'>'} 18 años)</h4>
                                 <p className="text-xs text-slate-500">Educación Media HC/TP</p>
                             </div>
                         </div>
                         <div className="space-y-3">
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-slate-600">Riesgo Principal</span>
                                 <span className="font-bold text-amber-500 bg-amber-50 px-2 py-1 rounded">Retiro Formal</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-slate-600">Tendencia</span>
                                 <span className="font-medium text-slate-800">Abandono por trabajo/salud</span>
                             </div>
                         </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Retiros Formales por Curso (Status 'Y')</h3>
                    <div className="h-64 md:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MOCK_COURSES}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="code" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                                <Legend />
                                <Bar name="Matrícula Inicial" dataKey="initialEnrollment" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                                <Bar name="Retiros Formales" dataKey="withdrawnStudents" fill="#64748b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Rendimiento Académico vs Asistencia</h3>
                     <div className="h-64 md:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={MOCK_COURSES}>
                                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                 <XAxis dataKey="code" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                 <YAxis yAxisId="left" orientation="left" domain={[0, 7]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                 <YAxis yAxisId="right" orientation="right" domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                 <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                                 <Legend />
                                 <Bar yAxisId="left" name="Promedio Notas" dataKey="averageClassGrade" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
                                 <Line yAxisId="right" type="monotone" name="Asistencia %" dataKey="averageAttendance" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: '#f97316' }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CoursesView = ({ onSelectCourse }: { onSelectCourse: (course: Course) => void }) => (
    <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">Cursos 2023</h2>
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                    type="text" 
                    placeholder="Buscar curso..." 
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {MOCK_COURSES.map(course => (
                <CourseCard key={course.id} course={course} onClick={() => onSelectCourse(course)} />
            ))}
        </div>
    </div>
);

const CourseDetailView = ({ course, onBack }: { course: Course, onBack: () => void }) => {
    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             <button onClick={onBack} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors font-medium">
                 <ChevronRight className="w-5 h-5 rotate-180 mr-1" />
                 Volver al listado
             </button>

             <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-8">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                     <div>
                         <span className="text-indigo-600 font-bold tracking-wide text-xs md:text-sm uppercase mb-1 block">{course.code} - {course.schedule}</span>
                         <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{course.name}</h1>
                         <p className="text-slate-500 mt-2 text-sm md:text-base">Profesor Jefe: <span className="font-semibold text-slate-700">{course.headTeacher}</span></p>
                     </div>
                     <div className="flex gap-3 w-full md:w-auto">
                         <div className="flex-1 text-center px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                             <p className="text-[10px] md:text-xs text-slate-400 uppercase font-bold">Promedio</p>
                             <p className={`text-lg md:text-xl font-bold ${course.averageClassGrade < 4.0 ? 'text-red-600' : 'text-slate-800'}`}>{course.averageClassGrade}</p>
                         </div>
                         <div className="flex-1 text-center px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                             <p className="text-[10px] md:text-xs text-slate-400 uppercase font-bold">Asistencia</p>
                             <p className={`text-lg md:text-xl font-bold ${course.averageAttendance < 85 ? 'text-orange-600' : 'text-slate-800'}`}>{course.averageAttendance}%</p>
                         </div>
                     </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 border-t border-slate-100 pt-6 md:pt-8">
                      <div className="lg:col-span-2">
                           <h3 className="text-lg font-bold text-slate-800 mb-4">Nómina de Estudiantes</h3>
                           <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse min-w-[600px]">
                                    <thead>
                                        <tr className="border-b border-slate-200">
                                            <th className="py-3 pr-4 font-semibold text-slate-500 text-sm">Nombre</th>
                                            <th className="py-3 px-4 font-semibold text-slate-500 text-sm text-center">Promedio</th>
                                            <th className="py-3 px-4 font-semibold text-slate-500 text-sm text-center">Asistencia</th>
                                            <th className="py-3 pl-4 font-semibold text-slate-500 text-sm text-right">Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {course.students.map(student => (
                                            <tr key={student.id} className="group hover:bg-slate-50 transition-colors">
                                                <td className="py-3 pr-4 font-medium text-slate-700 whitespace-nowrap">{student.name}</td>
                                                <td className="py-3 px-4 text-center font-mono">
                                                    {student.averageGrade ? (
                                                        <span className={student.averageGrade < 4.0 ? 'text-red-600 font-bold' : 'text-slate-600'}>
                                                            {student.averageGrade}
                                                        </span>
                                                    ) : <span className="text-slate-300">-</span>}
                                                </td>
                                                <td className="py-3 px-4 text-center font-mono">
                                                    {student.attendanceRate ? (
                                                        <span className={student.attendanceRate < 85 ? 'text-orange-600 font-bold' : 'text-slate-600'}>
                                                            {student.attendanceRate}%
                                                        </span>
                                                    ) : <span className="text-slate-300">-</span>}
                                                </td>
                                                <td className="py-3 pl-4 text-right">
                                                    <span className={`inline-block px-2 py-1 rounded-md text-xs font-bold ${
                                                        student.status === 'withdrawn' ? 'bg-slate-100 text-slate-500' :
                                                        student.status === 'at-risk' ? 'bg-red-100 text-red-700' :
                                                        student.status === 'excellent' ? 'bg-green-100 text-green-700' :
                                                        'bg-blue-100 text-blue-700'
                                                    }`}>
                                                        {student.status === 'withdrawn' ? 'Retirado' :
                                                         student.status === 'at-risk' ? 'Reprobado' :
                                                         student.status === 'excellent' ? 'Promovido' : 'Activo'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                           </div>
                      </div>
                      <div>
                          <div className="bg-slate-50 rounded-xl p-4 md:p-6 mb-6">
                               <h4 className="font-bold text-slate-800 mb-4">Distribución Final</h4>
                               <div className="h-48">
                                   <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie 
                                                data={course.gradeDistribution} 
                                                dataKey="count" 
                                                nameKey="range" 
                                                cx="50%" 
                                                cy="50%" 
                                                innerRadius={40} 
                                                outerRadius={70} 
                                                paddingAngle={5}
                                            >
                                                {course.gradeDistribution.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend verticalAlign="bottom" height={36}/>
                                        </PieChart>
                                   </ResponsiveContainer>
                               </div>
                          </div>
                      </div>
                 </div>
             </div>
        </div>
    );
}

// --- Main App Component ---

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'courses' | 'students' | 'grades' | 'demographics' | 'article7' | 'critical_subjects' | 'critical_focus'>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
      if (selectedCourse) {
          return <CourseDetailView course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
      }

      switch (currentView) {
          case 'dashboard': return <DashboardView onNavigate={setCurrentView} />;
          case 'courses': return <CoursesView onSelectCourse={setSelectedCourse} />;
          case 'students': return <StudentsView />;
          case 'grades': return <RetentionView />;
          case 'demographics': return <DemographicsView />;
          case 'article7': return <Article7View />;
          case 'critical_subjects': return <CriticalSubjectsView />;
          case 'critical_focus': return <CriticalFocusView />;
          default: return <DashboardView onNavigate={setCurrentView} />;
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
             <div className="flex items-center space-x-2">
                 <div className="bg-indigo-600 text-white p-2 rounded-lg">
                     <GraduationCap className="w-6 h-6" />
                 </div>
                 <span className="text-xl font-bold text-slate-800">Estadísticas CEIA25</span>
             </div>
             <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-600">
                 <X className="w-6 h-6" />
             </button>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
             <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2 mt-4">General</div>
             <SidebarItem 
                icon={LayoutDashboard} 
                label="Dashboard General" 
                active={currentView === 'dashboard' && !selectedCourse} 
                onClick={() => { setCurrentView('dashboard'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={BookOpen} 
                label="Cursos y Rendimiento" 
                active={currentView === 'courses' || !!selectedCourse} 
                onClick={() => { setCurrentView('courses'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={Users} 
                label="Directorio Estudiantes" 
                active={currentView === 'students'} 
                onClick={() => { setCurrentView('students'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={TrendingUp} 
                label="Informe de Retención" 
                active={currentView === 'grades'} 
                onClick={() => { setCurrentView('grades'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />

             <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2 mt-6">Análisis Específicos</div>
             <SidebarItem 
                icon={Baby} 
                label="Perfiles Demográficos" 
                active={currentView === 'demographics'} 
                onClick={() => { setCurrentView('demographics'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={FileCheck} 
                label="Casos Artículo 7" 
                active={currentView === 'article7'} 
                onClick={() => { setCurrentView('article7'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={ClipboardList} 
                label="Asignaturas Críticas" 
                active={currentView === 'critical_subjects'} 
                onClick={() => { setCurrentView('critical_subjects'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
             <SidebarItem 
                icon={AlertCircle} 
                label="Foco Crítico" 
                active={currentView === 'critical_focus'} 
                onClick={() => { setCurrentView('critical_focus'); setSelectedCourse(null); setIsSidebarOpen(false); }} 
             />
          </nav>

          <div className="p-4 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-4 flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center text-white font-bold shrink-0">
                      JR
                  </div>
                  <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-tight">APLICACIÓN CREADA POR</p>
                      <p className="text-sm font-bold text-slate-800 leading-tight">Juan P. Ramírez</p>
                      <p className="text-xs text-indigo-600 font-medium leading-tight">Amigo de la IA</p>
                  </div>
              </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
         {/* Header */}
         <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8">
             <div className="flex items-center">
                 <button onClick={() => setIsSidebarOpen(true)} className="mr-4 lg:hidden text-slate-500 hover:text-indigo-600">
                     <Menu className="w-6 h-6" />
                 </button>
                 <h2 className="text-lg md:text-xl font-bold text-slate-800 truncate max-w-[200px] md:max-w-none">
                     {selectedCourse ? 'Detalle de Curso' : 
                      currentView === 'dashboard' ? 'Resumen Ejecutivo 2025' :
                      currentView === 'courses' ? 'Gestión de Cursos' : 
                      currentView === 'students' ? 'Estudiantes' :
                      currentView === 'grades' ? 'Retención' :
                      currentView === 'demographics' ? 'Análisis Demográfico' : 
                      currentView === 'article7' ? 'Reporte Artículo 7' : 
                      currentView === 'critical_subjects' ? 'Asignaturas Críticas' : 'Foco Crítico: Deserción Real'}
                 </h2>
             </div>
             <div className="flex items-center space-x-4">
                 <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                     <Bell className="w-6 h-6" />
                     <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                 </button>
             </div>
         </header>

         {/* Scrollable Area */}
         <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
             <div className="max-w-7xl mx-auto">
                 {renderContent()}
             </div>
         </div>
      </main>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900 bg-opacity-50 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
      )}

    </div>
  );
};

export default App;