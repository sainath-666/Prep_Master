
import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import Header from './components/Header';
import ExamCard from './components/ExamCard';
import MockTestInterface from './components/MockTestInterface';
import MockTestDashboard from './components/MockTestDashboard';
import Pricing from './components/Pricing';
import Institutions from './components/Institutions';
import { ExamType, AppRoute } from './types';

function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('home');
  const [selectedExam, setSelectedExam] = useState<ExamType>(ExamType.PTE);

  const handleExamSelect = (type: ExamType) => {
    setSelectedExam(type);
    setCurrentRoute('active-test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderRoute = () => {
    switch (currentRoute) {
      case 'mock-tests':
        return <MockTestDashboard onSelectExam={handleExamSelect} />;
      case 'pricing':
        return <Pricing onSelectPlan={() => setCurrentRoute('mock-tests')} />;
      case 'institutions':
        return <Institutions />;
      case 'active-test':
        return <MockTestInterface examType={selectedExam} onBack={() => setCurrentRoute('mock-tests')} />;
      case 'home':
      default:
        return (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <div className="relative pt-16 pb-16 lg:pt-32 lg:pb-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-black mb-8 animate-slide-up uppercase tracking-widest">
                  <span className="flex h-2 w-2 relative mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  AI Grading Engine v2.0
                </div>
                
                <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tight mb-8 leading-[0.9] animate-slide-up animation-delay-100">
                  Precision <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Performance.</span>
                </h1>
                
                <p className="mt-8 max-w-2xl mx-auto text-xl text-gray-500 leading-relaxed animate-slide-up animation-delay-200 font-medium">
                  The only AI-native platform designed to simulate actual test environments for PTE, IELTS, and more. 98% scoring accuracy.
                </p>
                
                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6 animate-slide-up animation-delay-300">
                  <button 
                    onClick={() => setCurrentRoute('mock-tests')}
                    className="px-12 py-5 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-lg"
                  >
                    Start Practice
                  </button>
                  <button 
                    onClick={() => setCurrentRoute('pricing')}
                    className="px-12 py-5 bg-white text-gray-900 font-black rounded-2xl border-2 border-gray-100 hover:border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-lg"
                  >
                    View Pricing
                  </button>
                </div>
              </div>
            </div>

            {/* Exam Selection Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 animate-slide-up animation-delay-300">
                 <div>
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">Available Exams</h2>
                    <p className="text-gray-500 mt-2 text-lg font-medium">Select your path to academic excellence.</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="animate-slide-up animation-delay-100">
                  <ExamCard 
                    type={ExamType.PTE}
                    title="PTE"
                    description="Pearson Test of English Academic"
                    colorClass="bg-gradient-to-br from-[#e0f2f1] to-[#b2dfdb]" 
                    iconColorClass="text-[#00897b]"
                    onClick={handleExamSelect}
                  />
                </div>
                <div className="animate-slide-up animation-delay-200">
                  <ExamCard 
                    type={ExamType.IELTS}
                    title="IELTS"
                    description="International English Language Testing System"
                    colorClass="bg-gradient-to-br from-[#fce4ec] to-[#f8bbd0]" 
                    iconColorClass="text-[#d81b60]"
                    onClick={handleExamSelect}
                  />
                </div>
                <div className="animate-slide-up animation-delay-300">
                  <ExamCard 
                    type={ExamType.DUOLINGO}
                    title="DUOLINGO"
                    description="Duolingo English Test"
                    colorClass="bg-gradient-to-br from-[#fffde7] to-[#fff9c4]" 
                    iconColorClass="text-[#fbc02d]"
                    onClick={handleExamSelect}
                  />
                </div>
                <div className="animate-slide-up animation-delay-500">
                  <ExamCard 
                    type={ExamType.CELPIP}
                    title="CELPIP"
                    description="Canadian English Language Proficiency Index Program"
                    colorClass="bg-gradient-to-br from-[#f5f5f5] to-[#e0e0e0]" 
                    iconColorClass="text-[#5d4037]"
                    onClick={handleExamSelect}
                  />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans relative overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute top-[30%] right-[-5%] w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      <Header currentRoute={currentRoute} setRoute={setCurrentRoute} />

      <main className="flex-grow relative z-10">
        {renderRoute()}
      </main>

      <footer className="bg-white border-t border-gray-100 py-16 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
               <div className="flex items-center mb-6 cursor-pointer" onClick={() => setCurrentRoute('home')}>
                <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                <span className="text-xl font-black text-gray-900">PrepMaster</span>
               </div>
               <p className="text-gray-500 font-medium leading-relaxed">
                 The world's most advanced AI platform for English proficiency exam preparation.
               </p>
            </div>
            <div>
               <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-6">Exams</h4>
               <ul className="space-y-4 text-sm font-bold text-gray-500">
                  <li><button onClick={() => handleExamSelect(ExamType.PTE)} className="hover:text-blue-600 transition-colors text-left">PTE Academic</button></li>
                  <li><button onClick={() => handleExamSelect(ExamType.IELTS)} className="hover:text-blue-600 transition-colors text-left">IELTS Academic</button></li>
                  <li><button onClick={() => handleExamSelect(ExamType.DUOLINGO)} className="hover:text-blue-600 transition-colors text-left">Duolingo</button></li>
                  <li><button onClick={() => handleExamSelect(ExamType.CELPIP)} className="hover:text-blue-600 transition-colors text-left">CELPIP</button></li>
               </ul>
            </div>
            <div>
               <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-6">Platform</h4>
               <ul className="space-y-4 text-sm font-bold text-gray-500">
                  <li><button onClick={() => setCurrentRoute('pricing')} className="hover:text-blue-600 transition-colors text-left">Pricing</button></li>
                  <li><button onClick={() => setCurrentRoute('institutions')} className="hover:text-blue-600 transition-colors text-left">Institutions</button></li>
                  <li><button onClick={() => setCurrentRoute('mock-tests')} className="hover:text-blue-600 transition-colors text-left">Mock Tests</button></li>
                  <li><button className="hover:text-blue-600 transition-colors text-left">Success Stories</button></li>
               </ul>
            </div>
            <div>
               <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-6">Support</h4>
               <ul className="space-y-4 text-sm font-bold text-gray-500">
                  <li><button className="hover:text-blue-600 transition-colors text-left">Help Center</button></li>
                  <li><button onClick={() => setCurrentRoute('institutions')} className="hover:text-blue-600 transition-colors text-left">Contact Us</button></li>
                  <li><button className="hover:text-blue-600 transition-colors text-left">Privacy Policy</button></li>
                  <li><button className="hover:text-blue-600 transition-colors text-left">Terms of Service</button></li>
               </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">© 2025 Sainathreddy. All rights reserved.</p>
            <div className="flex gap-6 grayscale opacity-50">
               <div className="w-5 h-5 bg-gray-400 rounded-full"></div>
               <div className="w-5 h-5 bg-gray-400 rounded-full"></div>
               <div className="w-5 h-5 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
