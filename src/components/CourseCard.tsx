import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onClick: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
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
