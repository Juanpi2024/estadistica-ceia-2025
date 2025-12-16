import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { ARTICLE_7_CASES } from '../constants';

export const Article7View = () => {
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
