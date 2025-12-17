import React, { useState, useMemo, useRef, useEffect } from 'react';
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
  Lightbulb,
  Mic,
  MicOff,
  Volume2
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
import { GoogleGenAI, Modality } from "@google/genai";
import { MOCK_COURSES, GLOBAL_STATS, DEMOGRAPHIC_CASES, ARTICLE_7_CASES } from './constants';
import { Course, Student } from './types';

// --- TTS Helper Functions ---

function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const speakWithGemini = async (text: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (base64Audio) {
      const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const outputNode = outputAudioContext.createGain();
      outputNode.connect(outputAudioContext.destination);

      const audioBytes = decodeBase64(base64Audio);
      const audioBuffer = await decodeAudioData(
        audioBytes,
        outputAudioContext,
        24000,
        1,
      );
      
      const source = outputAudioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(outputNode);
      source.start();
    }
  } catch (error) {
    console.error("Error generating speech:", error);
  }
};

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

const AppLogo = ({ size = "large" }: { size?: "large" | "small" }) => {
  const [error, setError] = useState(false);
  const logoUrl = "https://drive.google.com/thumbnail?id=1o8SO_Icip2yXabpTmYQfXY5xetafzmEH&sz=w256";

  if (error) {
    if (size === "large") {
      return (
        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 shrink-0">
          <GraduationCap className="w-7 h-7" />
        </div>
      );
    } else {
      return (
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shrink-0">
          <GraduationCap className="w-6 h-6" />
        </div>
      );
    }
  }

  return (
    <img 
      src={logoUrl} 
      alt="Logo CEIA25" 
      className={`${size === "large" ? "w-12 h-12" : "w-10 h-10"} object-contain shrink-0`}
      onError={() => setError(true)}
    />
  );
};

const VoiceSearchButton = ({ onSearch, placeholderText }: { onSearch: (term: string) => void, placeholderText: string }) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const toggleVoiceSearch = () => {
    if (isListening) {
        if (recognitionRef.current) {
            recognitionRef.current.abort();
        }
        setIsListening(false);
        return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta búsqueda por voz.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.lang = 'es-CL';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onSearch(transcript);
    };

    recognition.onerror = (event: any) => {
      if (event.error !== 'aborted') {
        console.error("Speech recognition error", event.error);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    try {
        recognition.start();
    } catch (e) {
        console.error("Error starting speech recognition:", e);
        setIsListening(false);
    }
  };

  return (
    <button 
      onClick={toggleVoiceSearch}
      title={placeholderText}
      className={`relative p-3 rounded-xl transition-all flex items-center gap-2 group ${
        isListening 
          ? 'bg-red-50 text-red-600 ring-2 ring-red-200 animate-pulse' 
          : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-100'
      }`}
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      <span className="hidden md:inline text-sm font-bold">
        {isListening ? "Escuchando..." : "Búsqueda por Voz"}
      </span>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
        {placeholderText}
        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-800"></div>
      </div>
    </button>
  );
};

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
            {Number(course.averageClassGrade).toFixed(1)}
          </p>
        </div>
        <div>
          <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Asistencia</p>
          <p className={`text-base md:text-lg font-bold ${course.averageAttendance < 85 ? 'text-red-600' : 'text-slate-700'}`}>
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
           <p className="text-[10px] md:text-xs text-slate-400 uppercase font-semibold">Repitentes</p>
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
    // Mock data for age analysis chart
    const ageStats = [
        { name: 'Menores (<18)', Asistencia: 42, Reprobación: 88, Deserción: 12 },
        { name: 'Adultos (18-50)', Asistencia: 68, Reprobación: 35, Deserción: 25 },
        { name: 'Mayores (50+)', Asistencia: 94, Reprobación: 5, Deserción: 58 },
    ];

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

            <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-800">Estadísticas Comparativas por Grupo Etario</h3>
                    <p className="text-sm text-slate-500">Visualización de las tendencias de Asistencia vs Riesgo Académico y Deserción</p>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ageStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
                            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                            <Bar name="% Asistencia Promedio" dataKey="Asistencia" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
                            <Bar name="% Tasa Reprobación" dataKey="Reprobación" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={32} />
                            <Bar name="% Tasa Retiro" dataKey="Deserción" fill="#eab308" radius={[6, 6, 0, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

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
                                            <span className={`font-bold ${student.attendance < 85 ? 'text-red-600' : 'text-green-500'}`}>{student.attendance}%</span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${student.attendance < 85 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${student.attendance}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                            student.status === 'Repitente' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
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
                        Fueron salvados por la discrecionalidad del Artículo 7, pero representan un <strong>riesgo latente</strong> para el presente año.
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
                    title="Riesgo 2025" 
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
                                            <span className="font-bold text-red-600">{student.attendance}%</span>
                                            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full bg-red-500" style={{ width: `${student.attendance}%` }}></div>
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
    const desertores = useMemo(() => {
        return MOCK_COURSES.flatMap(c => 
            c.students.map(s => ({...s, courseName: c.name, courseCode: c.code}))
        ).filter(s => s.status === 'at-risk' && s.attendanceRate < 50)
        .sort((a, b) => a.attendanceRate - b.attendanceRate);
    }, []);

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
                                                <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full border border-red-100">REPITENTE</span>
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

const StudentsView = ({ initialSearchTerm = '' }: { initialSearchTerm?: string }) => {
    const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
    const [statusFilter, setStatusFilter] = useState('all');
    const [attendanceFilter, setAttendanceFilter] = useState('all');

    useEffect(() => {
        if (initialSearchTerm) {
            setSearchTerm(initialSearchTerm);
        }
    }, [initialSearchTerm]);
  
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
                  <VoiceSearchButton 
                    onSearch={setSearchTerm} 
                    placeholderText="Busca algún curso o alumno en particular por voz"
                  />
                  <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
                      <select 
                          value={statusFilter}
                          onChange={(e: any) => setStatusFilter(e.target.value)}
                          className="flex-1 sm:flex-none px-3 py-2 bg-white border border-slate-200 rounded-lg text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                          <option value="all">Estado: Todos</option>
                          <option value="active">Promovidos</option>
                          <option value="at-risk">Repitentes</option>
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
                           <span className={`text-xs font-bold ${student.attendanceRate < 85 ? 'text-red-600' : 'text-slate-600'}`}>{student.attendanceRate}%</span>}
                      </td>
                       <td className="px-4 py-3 md:px-6 md:py-4 font-bold text-slate-700">{student.averageGrade > 0 ? student.averageGrade.toFixed(1) : '-'}</td>
                       <td className="px-4 py-3 md:px-6 md:py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              student.status === 'withdrawn' ? 'bg-slate-100 text-slate-500' :
                              student.status === 'at-risk' ? 'bg-red-100 text-red-800' :
                              'bg-blue-100 text-blue-800'
                          }`}>
                              {student.status === 'withdrawn' ? 'Retirado' : 
                               student.status === 'at-risk' ? 'Repitente' : 
                               'Promovido'}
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

const CourseDetailView = ({ course, onBack }: { course: Course, onBack: () => void }) => {
   return (
     <div className="space-y-6 animate-fade-in">
        <button onClick={onBack} className="flex items-center text-slate-500 hover:text-indigo-600 font-medium transition-colors">
            <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
            Volver al Panel
        </button>
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold mb-2 uppercase tracking-wide">
                        {course.code}
                    </span>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{course.name}</h1>
                    <div className="flex items-center gap-2 text-slate-500 mt-2">
                        <Users className="w-4 h-4" />
                        <span>Profesor Jefe: <strong>{course.headTeacher}</strong></span>
                    </div>
                </div>
                 <div className="flex gap-3">
                    <div className="text-right px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-400 uppercase font-bold">Promedio</p>
                        <p className={`text-xl font-bold ${course.averageClassGrade < 4.0 ? 'text-red-600' : 'text-slate-700'}`}>{Number(course.averageClassGrade).toFixed(1)}</p>
                    </div>
                    <div className="text-right px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs text-slate-400 uppercase font-bold">Asistencia</p>
                        <p className={`text-xl font-bold ${course.averageAttendance < 85 ? 'text-red-600' : 'text-slate-700'}`}>{course.averageAttendance}%</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="h-64 md:col-span-1">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Distribución de Rendimiento</h3>
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={course.gradeDistribution}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="count"
                                nameKey="range"
                            >
                                {course.gradeDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value, name) => [value, name]} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="md:col-span-2">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Nómina de Estudiantes</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-xs">
                                <tr>
                                    <th className="px-4 py-3 rounded-l-lg">Nombre</th>
                                    <th className="px-4 py-3">Promedio</th>
                                    <th className="px-4 py-3">Asistencia</th>
                                    <th className="px-4 py-3 rounded-r-lg">Estado</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {course.students.map((student) => (
                                    <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-4 py-3 font-medium text-slate-700">{student.name}</td>
                                        <td className="px-4 py-3 font-bold">{student.averageGrade > 0 ? student.averageGrade.toFixed(1) : '-'}</td>
                                        <td className={`px-4 py-3 font-bold ${student.attendanceRate < 85 ? 'text-red-500' : 'text-slate-600'}`}>
                                            {student.attendanceRate ? `${student.attendanceRate}%` : '-'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                                student.status === 'withdrawn' ? 'bg-slate-100 text-slate-500' :
                                                student.status === 'at-risk' ? 'bg-red-100 text-red-700' :
                                                'bg-blue-100 text-blue-700'
                                            }`}>
                                                {student.status === 'withdrawn' ? 'Retirado' : 
                                                 student.status === 'at-risk' ? 'Repitente' : 
                                                 'Promovido'}
                                            </span>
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
}

// Updated Dashboard to include original banners + new "Foco Crítico" section
const DashboardView = ({ onNavigate, onSearch, onCourseClick }: { onNavigate: (view: any) => void, onSearch: (term: string) => void, onCourseClick: (course: Course) => void }) => {
    const [searchTerm, setSearchTerm] = useState('');
  
    const filteredCourses = useMemo(() => {
        return MOCK_COURSES.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.headTeacher.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    // Handle internal search and propagate to parent if needed
    const handleSearch = (term: string) => {
        setSearchTerm(term);
        onSearch(term);
    }

    return (
        <div className="space-y-6 md:space-y-8 animate-fade-in">
             {/* Search Header for Dashboard */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Mic className="w-5 h-5 text-indigo-500" />
                        Búsqueda Rápida
                    </h2>
                    <p className="text-slate-500 text-sm">Encuentra estudiantes usando tu voz DICTA 1 O SUS 2 APELLIDOS.</p>
                </div>
                <div className="w-full md:w-auto flex gap-2">
                     <div className="relative group w-full sm:w-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input 
                        type="text" 
                        placeholder="Buscar curso, profesor..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-full sm:w-64 text-sm"
                        />
                    </div>
                    <VoiceSearchButton 
                        onSearch={handleSearch}
                        placeholderText="Dí el nombre del alumno o curso..." 
                    />
                </div>
            </div>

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
                    value={Number(GLOBAL_STATS.averageGlobalGrade).toFixed(1)} 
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
                             <div className="p-2 bg-red-100 text-red-600 rounded-full">
                                 <Baby className="w-5 h-5" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-slate-800">Menores de Edad</h4>
                                 <p className="text-xs text-slate-500">Alta Inasistencia</p>
                             </div>
                         </div>
                         <p className="text-sm text-slate-600 mb-2">
                             Problema crítico de asistencia, pero matriculados. Riesgo de reprobación masiva.
                         </p>
                         <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                             <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                         </div>
                         <p className="text-xs text-right text-red-500 font-bold mt-1">Riesgo Alto</p>
                    </div>

                    {/* Adults */}
                    <div className="p-4 md:p-6 bg-white/60">
                         <div className="flex items-center gap-3 mb-4">
                             <div className="p-2 bg-green-100 text-green-600 rounded-full">
                                 <Accessibility className="w-5 h-5" />
                             </div>
                             <div>
                                 <h4 className="font-bold text-slate-800">Adultos Mayores</h4>
                                 <p className="text-xs text-slate-500">Alta Deserción</p>
                             </div>
                         </div>
                         <p className="text-sm text-slate-600 mb-2">
                             Excelente asistencia cuando están activos, pero alto riesgo de retiro formal.
                         </p>
                         <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                             <div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                         </div>
                         <p className="text-xs text-right text-yellow-600 font-bold mt-1">Riesgo Medio</p>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    Cursos Activos
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} onClick={() => onCourseClick(course)} />
                ))}
                </div>
            </div>
        </div>
    );
};

const App = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  const navigateTo = (view: string) => {
    setCurrentView(view);
    setSelectedCourse(null);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleCourseClick = (course: Course) => {
      setSelectedCourse(course);
      window.scrollTo(0, 0);
  };

  const handleBackToDashboard = () => {
      setSelectedCourse(null);
  };

  const renderView = () => {
    if (currentView === 'dashboard' && selectedCourse) {
        return <CourseDetailView course={selectedCourse} onBack={handleBackToDashboard} />;
    }

    switch(currentView) {
      case 'dashboard': return <DashboardView onNavigate={navigateTo} onSearch={(term) => { setGlobalSearchTerm(term); /* navigateTo('students'); */ }} onCourseClick={handleCourseClick} />;
      case 'demographics': return <DemographicsView />;
      case 'article7': return <Article7View />;
      case 'critical_focus': return <CriticalFocusView />;
      case 'critical_subjects': return <CriticalSubjectsView />;
      case 'students': return <StudentsView initialSearchTerm={globalSearchTerm} />;
      case 'retention': return <RetentionView />;
      default: return <DashboardView onNavigate={navigateTo} onSearch={(term) => { setGlobalSearchTerm(term); /* navigateTo('students'); */ }} onCourseClick={handleCourseClick} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 h-screen w-72 bg-white border-r border-slate-200 z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <AppLogo size="large" />
                <div>
                    <h1 className="text-xl font-black text-slate-800 tracking-tight leading-none">Estadísticas<br/>CEIA25</h1>
                </div>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
            </button>
        </div>

        <nav className="px-4 space-y-2 mt-2">
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">General</p>
            <SidebarItem icon={LayoutDashboard} label="Panel General" active={currentView === 'dashboard' && !selectedCourse} onClick={() => navigateTo('dashboard')} />
            <SidebarItem icon={Users} label="Directorio Estudiantes" active={currentView === 'students'} onClick={() => navigateTo('students')} />
            <SidebarItem icon={UserMinus} label="Retención Escolar" active={currentView === 'retention'} onClick={() => navigateTo('retention')} />
            
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mt-8 mb-2">Análisis Crítico</p>
            <SidebarItem icon={Baby} label="Demografía y Riesgo" active={currentView === 'demographics'} onClick={() => navigateTo('demographics')} />
            <SidebarItem icon={AlertCircle} label="Foco Crítico (Deserción)" active={currentView === 'critical_focus'} onClick={() => navigateTo('critical_focus')} />
            <SidebarItem icon={ShieldCheck} label="Promoción Art. 7" active={currentView === 'article7'} onClick={() => navigateTo('article7')} />
            <SidebarItem icon={BookOpen} label="Asignaturas Críticas" active={currentView === 'critical_subjects'} onClick={() => navigateTo('critical_subjects')} />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100 bg-slate-50">
             <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center text-white font-bold text-sm">
                     JR
                 </div>
                 <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-tight">APLICACIÓN CREADA<br/>POR</p>
                     <p className="text-sm font-bold text-slate-800">Juan P. Ramírez</p>
                 </div>
             </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
          {/* Mobile Header */}
          <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30">
               <div className="flex items-center gap-3">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="text-slate-500 hover:text-slate-700">
                        <Menu className="w-6 h-6" />
                    </button>
                    <span className="font-bold text-slate-800">Estadísticas CEIA25</span>
               </div>
               <AppLogo size="small" />
          </header>

          <div className="p-4 md:p-8 max-w-7xl mx-auto">
              {renderView()}
          </div>
      </main>
    </div>
  );
};

export default App;