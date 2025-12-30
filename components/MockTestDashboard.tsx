
import React, { useState } from 'react';
import { ExamType } from '../types';
import { BookOpen, Headphones, MessageSquare, PenTool, LayoutGrid, Timer } from 'lucide-react';

interface MockTestDashboardProps {
  onSelectExam: (type: ExamType) => void;
}

const MockTestDashboard: React.FC<MockTestDashboardProps> = ({ onSelectExam }) => {
  const [activeExamType, setActiveExamType] = useState<ExamType>(ExamType.PTE);

  const modules = [
    { title: 'Full Mock Test', icon: <Timer className="w-6 h-6" />, color: 'bg-blue-600', count: '12 Full Tests' },
    { title: 'Reading Section', icon: <BookOpen className="w-6 h-6" />, color: 'bg-green-600', count: '45 Modules' },
    { title: 'Listening Section', icon: <Headphones className="w-6 h-6" />, color: 'bg-purple-600', count: '38 Modules' },
    { title: 'Writing Section', icon: <PenTool className="w-6 h-6" />, color: 'bg-orange-600', count: '24 Modules' },
    { title: 'Speaking Section', icon: <MessageSquare className="w-6 h-6" />, color: 'bg-pink-600', count: '15 Modules' },
    { title: 'Grammar & Vocab', icon: <LayoutGrid className="w-6 h-6" />, color: 'bg-indigo-600', count: '100+ Drills' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Mock Test <span className="text-blue-600">Hub</span></h2>
          <p className="text-gray-500 mt-2 text-lg font-medium">Choose a specific skill to sharpen or take a full-length simulation.</p>
        </div>
        <div className="flex flex-wrap gap-2">
           {['PTE', 'IELTS', 'DUOLINGO', 'CELPIP'].map(exam => (
             <button 
              key={exam}
              onClick={() => setActiveExamType(exam as ExamType)}
              className={`px-6 py-2 rounded-xl border font-bold transition-all shadow-sm ${
                activeExamType === exam 
                ? 'bg-blue-600 border-blue-600 text-white shadow-blue-200' 
                : 'bg-white border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600'
              }`}
             >
               {exam}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((mod, idx) => (
          <div 
            key={mod.title}
            onClick={() => onSelectExam(activeExamType)}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`w-14 h-14 ${mod.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
              {mod.icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{mod.title}</h3>
            <p className="text-gray-500 font-medium mb-6">Master specific techniques with AI-curated {mod.title.toLowerCase()} for {activeExamType}.</p>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{mod.count}</span>
              <button className="text-blue-600 font-bold group-hover:translate-x-2 transition-transform">Start Now →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MockTestDashboard;
