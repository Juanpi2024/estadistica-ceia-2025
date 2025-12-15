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
  ShieldCheck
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

// --- Components ---

const StatCard = ({ title, value, subtext, icon: Icon, color }: { title: string, value: string | number, subtext?: string, icon: any, color: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between transition-all hover:shadow-md">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      {subtext && <p className="text-xs mt-1 font-medium text-slate-400">{subtext}</p>}
    </div>
    <div className={`p-4 rounded-xl ${color} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
  </div>
);

const CourseCard: React.FC<{ course: Course; onClick: () => void }> = ({ course, onClick }) => {
  const retentionRate = Math.round((course.finalEnrollment / course.initialEnrollment) * 100);
  
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 cursor-pointer hover:shadow-md transition-all hover:border-indigo-100 group relative overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-2 h-full ${
        course.averageClassGrade < 4.0 ? 'bg-red-500' : 
        course.averageClassGrade < 5.0 ? 'bg-yellow-500' : 'bg-green-500'
      }`}></div>

      <div className="flex justify-between items-start mb-4 pr-4">
        <div>
          <span className={`inline-block px-2 py-1 text-xs font-bold rounded-md mb-2 ${
            course.specialty === 'TP-Elec' ? 'bg-blue-100 text-blue-700' :
            course.specialty === 'TP-Parv' ? 'bg-pink-100 text-pink-700' :
            course.specialty === 'Básica' ? 'bg-orange-100 text-orange-700' :
            'bg-indigo-100 text-indigo-700'
          }`}>{course.code}</span>
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight h-12 overflow-hidden">{course.name}</h3>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4">
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold">Promedio</p>
          <p className={`text-lg font-bold ${course.averageClassGrade < 4.0 ? 'text-red-600' : 'text-slate-700'}`}>
            {course.averageClassGrade}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold">Asistencia</p>
          <p className={`text-lg font-bold ${course.averageAttendance < 50 ? 'text-red-600' : 'text-slate-700'}`}>
            {course.averageAttendance}%
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase font-semibold">Retención</p>
          <p className={`text-sm font-bold ${retentionRate < 60 ? 'text-red-500' : 'text-slate-600'}`}>
            {retentionRate}% ({course.finalEnrollment}/{course.initialEnrollment})
          </p>
        </div>
        <div>
           <p className="text-xs text-slate-400 uppercase font-semibold">Reprobados</p>
           <p className={`text-sm font-bold ${course.failedStudents > course.passedStudents ? 'text-red-600' : 'text-slate-600'}`}>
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
        <div className="space-y-8 animate-fade-in">
             <div className="bg-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-3xl font-bold mb-4">Análisis de Perfiles de Riesgo: Edad</h1>
                    <p className="text-indigo-100 text-lg leading-relaxed">
                        Existe una correlación directa entre la edad del estudiante y el tipo de riesgo académico.
                        Mientras los menores de edad presentan una crisis de <strong>asistencia</strong>, los adultos mayores enfrentan un mayor riesgo de <strong>deserción formal</strong>.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Profile: Minors */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border-l-8 border-red-500 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-red-100 rounded-full text-red-600">
                             <Baby className="w-8 h-8" />
                        </div>
                        <div>
                             <h3 className="text-xl font-bold text-slate-800">Menores de Edad (Menos de 18)</h3>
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
                             <span className="font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">Reprobación por Inasistencia</span>
                        </div>
                    </div>
                </div>

                {/* Profile: Adults */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border-l-8 border-green-500 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-green-100 rounded-full text-green-600">
                             <Accessibility className="w-8 h-8" />
                        </div>
                        <div>
                             <h3 className="text-xl font-bold text-slate-800">Adultos Mayores (18+)</h3>
                             <p className="text-slate-500 text-sm">Nacidos antes de 2007</p>
                        </div>
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="bg-slate-50 p-4 rounded-xl">
                             <h4 className="font-bold text-slate-700 mb-2">Comportamiento Crítico</h4>
                             <p className="text-slate-600 text-sm">
                                 Si logran mantenerse en el sistema, su asistencia es alta y aprueban sin problemas.
                                 Sin embargo, son el grupo más propenso a retirarse formalmente (estado "Y").
                             </p>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                             <span className="text-slate-500">Riesgo Principal:</span>
                             <span className="font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Deserción Formal (Retiro)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Summary Statistics Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-800">Tabla Resumen: Estadísticas Comparadas</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4 border-b border-slate-100">Indicador</th>
                                <th className="px-6 py-4 border-b border-slate-100 text-red-600">Menores de Edad ({'<'} 18 años)</th>
                                <th className="px-6 py-4 border-b border-slate-100 text-green-600">Mayores de Edad (18 años y +)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-sm">
                            <tr className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-700">Población Total (Matrícula)</td>
                                <td className="px-6 py-4">~62 Estudiantes</td>
                                <td className="px-6 py-4">~143 Estudiantes</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-700">Tasa de Aprobación Real</td>
                                <td className="px-6 py-4">46% <span className="text-xs text-slate-400">(Baja)</span></td>
                                <td className="px-6 py-4">39% <span className="text-xs text-slate-400">(Baja por retiros)</span></td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-700">Tasa de Reprobación</td>
                                <td className="px-6 py-4 font-bold text-red-600">37% <span className="text-xs font-normal text-slate-500">(Muy Alta)</span></td>
                                <td className="px-6 py-4 font-bold text-green-600">10% <span className="text-xs font-normal text-slate-500">(Baja)</span></td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-700">Tasa de Retiro (Deserción)</td>
                                <td className="px-6 py-4 text-slate-600">16% <span className="text-xs text-slate-400 block">Se quedan pero no asisten</span></td>
                                <td className="px-6 py-4 font-bold text-orange-500">51% <span className="text-xs font-normal text-slate-500 block">Abandonan masivamente</span></td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-700">Promedio Asistencia (Aprox.)</td>
                                <td className="px-6 py-4 text-red-600 font-bold">~48%</td>
                                <td className="px-6 py-4 text-green-600 font-bold">~65%</td>
                            </tr>
                            <tr className="hover:bg-slate-50 bg-slate-50/30">
                                <td className="px-6 py-4 font-bold text-slate-800">Tendencia Principal</td>
                                <td className="px-6 py-4 font-bold text-red-600 uppercase text-xs">Ausentismo Crónico</td>
                                <td className="px-6 py-4 font-bold text-orange-600 uppercase text-xs">Deserción Laboral/Personal</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                    <h3 className="text-lg font-bold text-slate-800">Comparación Visual de Casos Reales (Actas 2025)</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Estudiante</th>
                                <th className="px-6 py-4">Grupo Etario</th>
                                <th className="px-6 py-4">Curso</th>
                                <th className="px-6 py-4">Asistencia Real</th>
                                <th className="px-6 py-4">Resultado</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {DEMOGRAPHIC_CASES.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-bold text-slate-700">{item.name}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                                            item.type === 'minor' ? 'bg-red-100 text-red-700' :
                                            item.type === 'adult' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                            {item.ageGroup}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.course}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full ${item.attendance < 50 ? 'bg-red-500' : 'bg-green-500'}`} 
                                                    style={{ width: `${item.attendance}%` }}
                                                ></div>
                                            </div>
                                            <span className={`text-sm font-bold ${item.attendance < 20 ? 'text-red-600' : 'text-slate-700'}`}>
                                                {item.attendance}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                         <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                             item.status === 'Reprobado' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
                                         }`}>
                                             {item.status}
                                         </span>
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
        <div className="space-y-8 animate-fade-in">
             <div className="bg-teal-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl">
                    <h1 className="text-3xl font-bold mb-4">Promoción Especial por Decreto (Art. 7)</h1>
                    <p className="text-teal-100 text-lg leading-relaxed">
                        Este listado detalla a los estudiantes que, a pesar de tener una <strong>asistencia inferior al 85%</strong> (requisito estándar), 
                        fueron <strong>promovidos</strong> debido a su rendimiento académico, aplicando la normativa vigente para la retención escolar.
                    </p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-white transform skew-x-12"></div>
            </div>

            {/* Total Count Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between border-l-4 border-l-teal-500">
                <div>
                     <p className="text-sm font-bold text-slate-500 uppercase mb-1">Total Colegio</p>
                     <p className="text-4xl font-bold text-slate-800">{ARTICLE_7_CASES.length}</p>
                     <p className="text-sm text-slate-500 mt-1">Alumnos promovidos bajo Art. 7</p>
                </div>
                <div className="p-4 rounded-xl bg-teal-50 text-teal-600">
                    <ShieldCheck className="w-10 h-10" />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-800">Nómina Oficial: Promovidos con Asistencia Crítica</h3>
                    <p className="text-slate-500 text-sm">Ordenado por porcentaje de asistencia (Descendente)</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Estudiante</th>
                                <th className="px-6 py-4">Curso</th>
                                <th className="px-6 py-4">Asistencia Real</th>
                                <th className="px-6 py-4">Situación</th>
                                <th className="px-6 py-4">Observación</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {ARTICLE_7_CASES.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-bold text-slate-700">{item.name}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.course}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full ${item.attendance < 50 ? 'bg-red-500' : item.attendance < 70 ? 'bg-orange-500' : 'bg-yellow-500'}`} 
                                                    style={{ width: `${item.attendance}%` }}
                                                ></div>
                                            </div>
                                            <span className={`text-sm font-bold ${item.attendance < 50 ? 'text-red-600' : 'text-slate-700'}`}>
                                                {item.attendance}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                         <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
                                             Promovido (P)
                                         </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wide">
                                        Art. 7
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

const StudentsView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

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
      const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
      
      if (filterStatus === 'active') {
         return matchesSearch && (student.status === 'active' || student.status === 'excellent');
      }

      return matchesSearch && matchesStatus;
    });
  }, [allStudents, searchTerm, filterStatus]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Directorio de Estudiantes</h1>
        <p className="text-slate-500">Búsqueda global en todos los cursos</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
             <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial w-full sm:w-64">
                   <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                   <input 
                      type="text" 
                      placeholder="Buscar por nombre o curso..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                   />
                </div>
                <select 
                    value={filterStatus}
                    onChange={(e: any) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                    <option value="all">Todos</option>
                    <option value="active">Promovidos</option>
                    <option value="at-risk">Reprobados</option>
                    <option value="withdrawn">Retirados</option>
                </select>
            </div>
             <div className="text-sm text-slate-500 font-medium">
                Mostrando {filteredStudents.length} estudiantes
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Estudiante</th>
                  <th className="px-6 py-4">Curso</th>
                  <th className="px-6 py-4">Asistencia</th>
                  <th className="px-6 py-4">Nota</th>
                  <th className="px-6 py-4">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3">
                       <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0
                                ${student.status === 'withdrawn' ? 'bg-slate-300' : 
                                  student.status === 'at-risk' ? 'bg-red-400' : 'bg-indigo-500'}
                            `}>
                                {student.name.charAt(0)}
                            </div>
                            <span className={`font-medium text-sm ${student.status === 'withdrawn' ? 'text-slate-400' : 'text-slate-700'}`}>
                                {student.name}
                            </span>
                        </div>
                    </td>
                    <td className="px-6 py-3 text-xs font-semibold text-slate-500">{student.courseCode}</td>
                    <td className="px-6 py-3">
                         {student.status === 'withdrawn' ? <span className="text-xs text-slate-400">N/A</span> : 
                         <span className={`text-xs font-bold ${student.attendanceRate < 50 ? 'text-red-600' : 'text-slate-600'}`}>{student.attendanceRate}%</span>}
                    </td>
                     <td className="px-6 py-3 font-bold text-slate-700">{student.averageGrade > 0 ? student.averageGrade.toFixed(1) : '-'}</td>
                     <td className="px-6 py-3">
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
                <h1 className="text-2xl font-bold text-slate-800">Informe de Retención Escolar</h1>
                <p className="text-slate-500">Análisis detallado de matrícula y deserción</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Comparativa de Matrícula vs Retiros (Ordenado por Deserción)</h3>
                <div className="h-96">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sortedCourses} layout="vertical" margin={{ left: 80, right: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#f1f5f9" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="code" type="category" width={80} tick={{fontSize: 10, fill: '#64748b'}} />
                            <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px' }} />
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
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Curso</th>
                                <th className="px-6 py-4">Matrícula Inicial</th>
                                <th className="px-6 py-4">Retirados</th>
                                <th className="px-6 py-4">Tasa Deserción</th>
                                <th className="px-6 py-4">Impacto</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {sortedCourses.map(course => {
                                const dropoutRate = ((course.withdrawnStudents / course.initialEnrollment) * 100).toFixed(1);
                                return (
                                    <tr key={course.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-700">{course.code}</p>
                                            <p className="text-xs text-slate-500 truncate w-48">{course.name}</p>
                                        </td>
                                        <td className="px-6 py-4 font-medium">{course.initialEnrollment}</td>
                                        <td className="px-6 py-4 text-red-600 font-bold">{course.withdrawnStudents}</td>
                                        <td className="px-6 py-4">{dropoutRate}%</td>
                                        <td className="px-6 py-4 w-1/3">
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

const DashboardHome = ({ onSelectCourse, onNavigate }: { onSelectCourse: (id: string) => void, onNavigate: (tab: string) => void }) => {
  const summaryData = [
    { label: "Matrícula Total (Carga Inicial)", value: "205 Estudiantes", percent: "100%", analysis: "Total de alumnos atendidos en el año.", color: "text-slate-800", bg: "bg-white" },
    { label: "Total Retirados (Deserción)", value: "69 Estudiantes", percent: "33,7%", analysis: "1 de cada 3 alumnos abandonó el colegio antes de terminar el año.", color: "text-red-600", bg: "bg-red-50" },
    { label: "Matrícula Final (Cierre)", value: "136 Estudiantes", percent: "66,3%", analysis: "Alumnos que llegaron al proceso de evaluación final.", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Total Promovidos", value: "95 Estudiantes", percent: "69,9%*", analysis: "De los que se quedaron, el ~70% logró aprobar.", color: "text-green-600", bg: "bg-green-50" },
    { label: "Total Reprobados", value: "41 Estudiantes", percent: "30,1%*", analysis: "El ~30% de los alumnos activos fracasó académica o administrativamente.", color: "text-red-600", bg: "bg-red-50" },
    { label: "Asistencia Media Institucional", value: "~58%", percent: "---", analysis: "Promedio ponderado bajo, influenciado por la crisis en Básica y 1° Ciclo.", color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Escuela Juanita Zuniga Fuentes - 2025</h1>
        <p className="text-slate-500">Diagnóstico Académico Institucional (Datos Oficiales Actas 2025)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Feature Card for Demographics */}
          <div 
            onClick={() => onNavigate('demographics')}
            className="cursor-pointer bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 relative overflow-hidden group"
          >
            <div className="relative z-10 flex items-center justify-between">
               <div>
                   <h2 className="text-2xl font-bold mb-2">Análisis por Edad</h2>
                   <p className="text-indigo-100 max-w-xl text-sm mb-4">
                       Correlación crítica: Edad vs Riesgo (Deserción vs Inasistencia).
                   </p>
                   <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold text-xs hover:bg-white/30 transition-colors">
                       Ver Informe <ChevronRight className="w-3 h-3 ml-1" />
                   </div>
               </div>
               <div className="hidden sm:flex flex-col gap-2 opacity-80">
                    <Baby className="w-8 h-8 text-red-200" />
                    <Accessibility className="w-8 h-8 text-green-200" />
               </div>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/2 bg-white opacity-5 transform skew-x-12 translate-x-12 group-hover:translate-x-8 transition-transform"></div>
          </div>

          {/* Feature Card for Article 7 */}
          <div 
            onClick={() => onNavigate('article7')}
            className="cursor-pointer bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 relative overflow-hidden group"
          >
            <div className="relative z-10 flex items-center justify-between">
               <div>
                   <h2 className="text-2xl font-bold mb-2">Promoción Especial (Art. 7)</h2>
                   <p className="text-teal-100 max-w-xl text-sm mb-4">
                       Detalle de alumnos promovidos con asistencia crítica ({'<'}85%).
                   </p>
                   <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold text-xs hover:bg-white/30 transition-colors">
                       Ver Nómina <ChevronRight className="w-3 h-3 ml-1" />
                   </div>
               </div>
               <div className="hidden sm:flex flex-col gap-2 opacity-80">
                    <ShieldCheck className="w-12 h-12 text-teal-200" />
               </div>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/2 bg-white opacity-5 transform skew-x-12 translate-x-12 group-hover:translate-x-8 transition-transform"></div>
          </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          subtext={`Total Retirados: ${GLOBAL_STATS.totalWithdrawn}`}
          icon={UserMinus} 
          color={GLOBAL_STATS.globalRetentionRate < 70 ? "bg-red-500" : "bg-orange-500"} 
        />
        <StatCard 
          title="Promedio General" 
          value={GLOBAL_STATS.averageGlobalGrade} 
          subtext="Escala 1.0 a 7.0"
          icon={GraduationCap} 
          color={GLOBAL_STATS.averageGlobalGrade < 5.0 ? "bg-yellow-500" : "bg-green-500"} 
        />
        <StatCard 
          title="Asistencia Media" 
          value={`${GLOBAL_STATS.averageGlobalAttendance}%`} 
          subtext="Crítico en Ciclo Inicial"
          icon={Clock} 
          color="bg-purple-500" 
        />
      </div>

      {/* Executive Summary Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-800">Resumen Ejecutivo de Rendimiento Anual</h3>
            <p className="text-sm text-slate-500">Indicadores clave del proceso académico 2025</p>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                        <th className="px-6 py-4">Indicador</th>
                        <th className="px-6 py-4">Total / Promedio</th>
                        <th className="px-6 py-4">% Respecto al Total</th>
                        <th className="px-6 py-4">Análisis</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {summaryData.map((row, idx) => (
                        <tr key={idx} className={`hover:bg-slate-50 transition-colors ${row.bg}`}>
                            <td className="px-6 py-4 font-bold text-slate-700">{row.label}</td>
                            <td className={`px-6 py-4 font-bold ${row.color}`}>{row.value}</td>
                            <td className="px-6 py-4 text-slate-600 font-medium">{row.percent}</td>
                            <td className="px-6 py-4 text-sm text-slate-600 italic">{row.analysis}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="p-4 bg-slate-50 text-xs text-slate-400 text-center border-t border-slate-100">
                * Porcentajes de Promovidos y Reprobados calculados sobre la Matrícula Final (136 estudiantes).
            </div>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Retention Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Retención vs Deserción por Curso</h3>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_COURSES} layout="vertical" margin={{ left: 80, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="code" type="category" width={80} tick={{fontSize: 10, fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{ borderRadius: '8px' }}
                />
                <Legend />
                <Bar name="Matrícula Final" dataKey="finalEnrollment" stackId="a" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                <Bar name="Retirados" dataKey="withdrawnStudents" stackId="a" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Performance */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Rendimiento vs Asistencia</h3>
          <div className="h-96 text-xs">
             <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={MOCK_COURSES} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid stroke="#f5f5f5" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="code" type="category" width={60} />
                <Tooltip />
                <Legend verticalAlign="top" height={36}/>
                <Bar name="Asistencia %" dataKey="averageAttendance" barSize={12} fill="#8884d8" />
                <Line name="Nota Promedio (x10)" dataKey={(d) => d.averageClassGrade * 10} stroke="#ff7300" strokeWidth={2} dot={{r:3}} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Course List */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Detalle por Cursos (Actas Oficiales)</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_COURSES.map(course => (
            <CourseCard key={course.id} course={course} onClick={() => onSelectCourse(course.id)} />
          ))}
        </div>
      </div>
    </div>
  );
};

const CourseDetail = ({ course, onBack }: { course: Course, onBack: () => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'withdrawn' | 'at-risk' | 'excellent'>('all');

  const retentionPercentage = Math.round((course.finalEnrollment / course.initialEnrollment) * 100);
  const failureRate = Math.round((course.failedStudents / course.finalEnrollment) * 100);

  const filteredStudents = useMemo(() => {
    return course.students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
      
      if (filterStatus === 'active') {
         return matchesSearch && (student.status === 'active' || student.status === 'excellent');
      }

      return matchesSearch && matchesStatus;
    });
  }, [course.students, searchTerm, filterStatus]);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors mb-2">
        <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
        Volver al Panel General
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-l-4 border-l-indigo-500">
        <div>
          <div className="flex items-center gap-3 mb-1">
             <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded">{course.code}</span>
             <h1 className="text-2xl font-bold text-slate-800">{course.name}</h1>
          </div>
          <div className="space-y-1 mt-2">
            <p className="text-slate-500 flex items-center gap-2 text-sm">
              <Users className="w-4 h-4" /> Profesor Jefe: <span className="font-semibold text-slate-700">{course.headTeacher}</span>
            </p>
            <p className="text-slate-500 flex items-center gap-2 text-sm">
              <UserMinus className="w-4 h-4" /> 
              <span className={`font-bold ${retentionPercentage < 60 ? 'text-red-600' : 'text-green-600'}`}>
                 {retentionPercentage}% Retención ({course.withdrawnStudents} Retirados)
              </span>
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
             <p className="text-xs text-slate-500 uppercase font-bold">Matrícula Final</p>
             <p className="text-xl font-bold text-slate-800">{course.finalEnrollment} <span className="text-xs text-slate-400 font-normal">/ {course.initialEnrollment}</span></p>
          </div>
          <div className="w-px bg-slate-200"></div>
          <div className="text-right">
             <p className="text-xs text-slate-500 uppercase font-bold">Promedio</p>
             <p className={`text-xl font-bold ${course.averageClassGrade < 4.0 ? 'text-red-600' : 'text-indigo-600'}`}>
               {course.averageClassGrade}
             </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-6">Resultados Finales (Acta)</h3>
           <div className="h-64 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={course.gradeDistribution}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {course.gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
           </div>
           <div className="mt-4 text-center">
             <p className="text-sm text-slate-500">Tasa de Reprobación: <span className={`font-bold ${failureRate > 20 ? 'text-red-600' : 'text-slate-700'}`}>{failureRate}%</span></p>
           </div>
        </div>
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center">
                <FileText className="w-8 h-8 text-indigo-500 mb-2" />
                <p className="text-3xl font-bold text-slate-800">{course.students.length}</p>
                <p className="text-xs text-slate-500 uppercase">Total Registros</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center">
                <UserMinus className="w-8 h-8 text-slate-400 mb-2" />
                <p className="text-3xl font-bold text-slate-800">{course.withdrawnStudents}</p>
                <p className="text-xs text-slate-500 uppercase">Retirados</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center">
                <AlertTriangle className="w-8 h-8 text-red-500 mb-2" />
                <p className="text-3xl font-bold text-slate-800">{course.failedStudents}</p>
                <p className="text-xs text-slate-500 uppercase">Reprobados</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center">
                <GraduationCap className="w-8 h-8 text-green-500 mb-2" />
                <p className="text-3xl font-bold text-slate-800">{course.passedStudents}</p>
                <p className="text-xs text-slate-500 uppercase">Promovidos</p>
             </div>
        </div>
      </div>

      {/* Student List (Complete Roster) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              Nómina Completa de Alumnos
            </h3>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                   <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                   <input 
                      type="text" 
                      placeholder="Buscar..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                   />
                </div>
                <select 
                    value={filterStatus}
                    onChange={(e: any) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                    <option value="all">Todos</option>
                    <option value="active">Promovidos</option>
                    <option value="at-risk">Reprobados</option>
                    <option value="withdrawn">Retirados</option>
                </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Estudiante</th>
                  <th className="px-6 py-4">Asistencia</th>
                  <th className="px-6 py-4">Promedio</th>
                  <th className="px-6 py-4">Estado Final</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white
                                ${student.status === 'withdrawn' ? 'bg-slate-300' : 
                                  student.status === 'at-risk' ? 'bg-red-400' : 'bg-indigo-500'}
                            `}>
                                {student.name.charAt(0)}
                            </div>
                            <span className={`font-medium text-sm ${student.status === 'withdrawn' ? 'text-slate-400' : 'text-slate-700'}`}>
                                {student.name}
                            </span>
                        </div>
                        </td>
                        <td className="px-6 py-3">
                        {student.status === 'withdrawn' ? (
                            <span className="text-xs text-slate-400 italic">N/A</span>
                        ) : (
                            <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${student.attendanceRate < 50 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${student.attendanceRate}%` }}></div>
                            </div>
                            <span className={`text-xs font-bold ${student.attendanceRate < 50 ? 'text-red-600' : 'text-slate-600'}`}>{student.attendanceRate}%</span>
                            </div>
                        )}
                        </td>
                        <td className="px-6 py-3 font-bold text-slate-700">
                        {student.averageGrade > 0 ? student.averageGrade.toFixed(1) : '-'}
                        </td>
                        <td className="px-6 py-3">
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
                    ))
                ) : (
                    <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                            No se encontraron alumnos con los filtros seleccionados.
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
};

// --- Main Layout ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const selectedCourse = useMemo(() => 
    MOCK_COURSES.find(c => c.id === selectedCourseId), 
  [selectedCourseId]);

  const handleSelectCourse = (id: string) => {
    setSelectedCourseId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDashboard = () => {
    setSelectedCourseId(null);
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    setSelectedCourseId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 lg:hidden glass"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-100 z-30 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
            <div className="p-1.5 bg-indigo-700 rounded-lg">
               <TrendingUp className="w-5 h-5 text-white" />
            </div>
            EduStats
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="px-4 space-y-2 mt-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Panel General" 
            active={!selectedCourseId && activeTab === 'dashboard'} 
            onClick={() => { handleNavigation('dashboard'); setIsSidebarOpen(false); }} 
          />
          <SidebarItem 
            icon={BookOpen} 
            label="Cursos" 
            active={!!selectedCourseId} 
            onClick={() => { handleNavigation('courses'); setIsSidebarOpen(false); }} 
          />
          <SidebarItem 
            icon={Users} 
            label="Estudiantes" 
            active={activeTab === 'students' && !selectedCourseId}
            onClick={() => { handleNavigation('students'); setIsSidebarOpen(false); }} 
          />
          <SidebarItem 
            icon={UserMinus} 
            label="Retención" 
            active={activeTab === 'grades' && !selectedCourseId}
            onClick={() => { handleNavigation('grades'); setIsSidebarOpen(false); }} 
          />
          <div className="pt-2 border-t border-slate-100 mt-2">
             <SidebarItem 
                icon={Baby} 
                label="Demografía y Edad" 
                active={activeTab === 'demographics' && !selectedCourseId}
                onClick={() => { handleNavigation('demographics'); setIsSidebarOpen(false); }} 
              />
              <SidebarItem 
                icon={ShieldCheck} 
                label="Casos Art. 7" 
                active={activeTab === 'article7' && !selectedCourseId}
                onClick={() => { handleNavigation('article7'); setIsSidebarOpen(false); }} 
              />
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-50">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="Admin" className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-sm font-bold text-slate-700">Director(a)</p>
              <p className="text-xs text-slate-500">Escuela J. Zuniga</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                <Menu className="w-6 h-6" />
             </button>
             <div className="hidden md:flex relative w-64">
               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
               <input 
                  type="text" 
                  placeholder="Buscar alumno..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
               />
             </div>
          </div>
          <div className="flex items-center gap-4">
             <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
               <Bell className="w-5 h-5" />
               <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             </button>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 max-w-7xl mx-auto">
          {selectedCourseId && selectedCourse ? (
            <CourseDetail course={selectedCourse} onBack={handleBackToDashboard} />
          ) : activeTab === 'students' ? (
             <StudentsView />
          ) : activeTab === 'grades' ? (
             <RetentionView />
          ) : activeTab === 'demographics' ? (
             <DemographicsView />
          ) : activeTab === 'article7' ? (
             <Article7View />
          ) : (
            <DashboardHome onSelectCourse={handleSelectCourse} onNavigate={handleNavigation} />
          )}
        </div>
      </main>
    </div>
  );
}