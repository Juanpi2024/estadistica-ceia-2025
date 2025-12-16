import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { MOCK_COURSES } from '../constants';

export const RetentionView = () => {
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
