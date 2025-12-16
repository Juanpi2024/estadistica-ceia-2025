import React, { useState, useMemo } from 'react';
import {
  Users,
  GraduationCap,
  ChevronRight,
  Search,
  UserMinus,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Course } from '../types';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack }) => {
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
