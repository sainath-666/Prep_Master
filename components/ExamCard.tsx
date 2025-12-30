import React from 'react';
import { Globe, Book, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { ExamType, ExamCardProps } from '../types';

const ExamCard: React.FC<ExamCardProps> = ({ type, title, description, colorClass, iconColorClass, onClick }) => {
  
  const getIcon = () => {
    switch (type) {
      case ExamType.PTE: return <HelpCircle className={`w-10 h-10 ${iconColorClass}`} />;
      case ExamType.IELTS: return <Globe className={`w-10 h-10 ${iconColorClass}`} />;
      case ExamType.DUOLINGO: return <MessageCircle className={`w-10 h-10 ${iconColorClass}`} />;
      case ExamType.CELPIP: return <Book className={`w-10 h-10 ${iconColorClass}`} />;
      default: return <Globe className="w-10 h-10" />;
    }
  };

  return (
    <div 
      onClick={() => onClick(type)}
      className={`
        relative overflow-hidden
        ${colorClass} 
        rounded-2xl p-8 
        flex flex-col items-center justify-center 
        cursor-pointer 
        transition-all duration-500 ease-out
        hover:shadow-2xl hover:-translate-y-2
        group min-h-[260px]
        border border-white/50
      `}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-700"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 bg-white shadow-lg p-5 rounded-2xl animate-float">
          {getIcon()}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 uppercase tracking-wide mb-3 group-hover:text-blue-900 transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-gray-600 text-center leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px]">
          {description}
        </p>

        <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-gray-700 bg-white/60 hover:bg-white px-4 py-2 rounded-full shadow-sm transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          Start Practice
          <ArrowRight className="w-3 h-3 ml-2 -mr-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default ExamCard;