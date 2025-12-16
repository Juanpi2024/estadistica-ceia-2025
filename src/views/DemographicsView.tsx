import React from 'react';
import { Baby, Accessibility } from 'lucide-react';
import { DEMOGRAPHIC_CASES } from '../constants';

export const DemographicsView = () => {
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
