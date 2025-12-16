import React from 'react';
import {
  Users,
  GraduationCap,
  Clock,
  ChevronRight,
  UserMinus,
  Baby,
  Accessibility,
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
  Line,
  ComposedChart
} from 'recharts';
import { MOCK_COURSES, GLOBAL_STATS } from '../constants';
import { StatCard } from '../components/StatCard';
import { CourseCard } from '../components/CourseCard';

interface DashboardHomeProps {
  onSelectCourse: (id: string) => void;
  onNavigate: (tab: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onSelectCourse, onNavigate }) => {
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
