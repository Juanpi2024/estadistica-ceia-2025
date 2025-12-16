import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { MOCK_COURSES } from '../constants';

export const StudentsView = () => {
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
