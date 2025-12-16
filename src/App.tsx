import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  TrendingUp,
  Search,
  Bell,
  Menu,
  X,
  UserMinus,
  Baby,
  ShieldCheck
} from 'lucide-react';
import { MOCK_COURSES } from './constants';
import { SidebarItem } from './components/SidebarItem';
import { DemographicsView } from './views/DemographicsView';
import { Article7View } from './views/Article7View';
import { StudentsView } from './views/StudentsView';
import { RetentionView } from './views/RetentionView';
import { DashboardHome } from './views/DashboardHome';
import { CourseDetail } from './views/CourseDetail';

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
