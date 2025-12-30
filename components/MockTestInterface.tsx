
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Send, CheckCircle, RefreshCcw, Loader2, Sparkles, AlertCircle, Clock, Flag, ChevronRight, Home, Layout } from 'lucide-react';
import { ExamType, Question, GradingResult } from '../types';
import { generatePracticeQuestion, gradeUserResponse } from '../services/geminiService';

interface MockTestInterfaceProps {
  examType: ExamType;
  onBack: () => void;
}

const MockTestInterface: React.FC<MockTestInterfaceProps> = ({ examType, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes mock
  const [testFinished, setTestFinished] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(1);

  const loadQuestion = async () => {
    setLoading(true);
    setResult(null);
    setUserAnswer('');
    try {
      const q = await generatePracticeQuestion(examType);
      setQuestion(q);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestion();
    const timer = setInterval(() => {
      if (!testFinished) {
        setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examType]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (!question || !userAnswer.trim()) return;
    setGrading(true);
    try {
      const grade = await gradeUserResponse(question, userAnswer, examType);
      setResult(grade);
    } catch (err) {
      console.error(err);
    } finally {
      setGrading(false);
    }
  };

  const handleNext = () => {
    if (currentIdx < 20) {
      setCurrentIdx(prev => prev + 1);
      loadQuestion();
    } else {
      setTestFinished(true);
    }
  };

  const handleFinish = () => {
    setTestFinished(true);
  };

  if (testFinished) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in bg-white">
        <div className="max-w-2xl w-full text-center">
          <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl animate-float">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">Test Completed!</h2>
          <p className="text-xl text-gray-500 font-medium mb-12">
            You've successfully finished the {examType} simulation. Your performance summary is ready.
          </p>
          
          <div className="grid grid-cols-3 gap-6 mb-12">
             <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <span className="block text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Time Used</span>
                <span className="text-2xl font-bold text-gray-900">{formatTime(1200 - timeLeft)}</span>
             </div>
             <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                <span className="block text-blue-400 text-xs font-black uppercase tracking-widest mb-1">Questions</span>
                <span className="text-2xl font-bold text-blue-900">{currentIdx}/20</span>
             </div>
             <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
                <span className="block text-green-400 text-xs font-black uppercase tracking-widest mb-1">Status</span>
                <span className="text-2xl font-bold text-green-900">Graded</span>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onBack}
              className="px-10 py-5 bg-gray-900 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl"
            >
              <Layout className="w-5 h-5" /> DASHBOARD
            </button>
            <button 
              onClick={() => { setTestFinished(false); setCurrentIdx(1); loadQuestion(); }}
              className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
            >
              <RefreshCcw className="w-5 h-5" /> RESTART TEST
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] animate-fade-in">
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25"></div>
          <div className="relative bg-white p-6 rounded-3xl shadow-2xl border border-blue-50">
             <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          </div>
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-2">Preparing Exam Environment</h3>
        <p className="text-gray-500 font-medium animate-pulse">Generating real-world {examType} scenario...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col animate-fade-in">
      {/* High-Stakes Exam Header */}
      <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-white/20 hidden sm:block"></div>
          <div>
            <span className="text-xs font-black text-blue-400 uppercase tracking-widest">{examType} Academic Test</span>
            <h1 className="text-sm font-bold text-gray-300">Section {Math.ceil(currentIdx / 5)}: Writing & Logic</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-8">
           <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${timeLeft < 300 ? 'bg-red-500/10 border-red-500/50 text-red-400' : 'bg-white/5 border-white/10 text-white'}`}>
              <Clock className="w-4 h-4" />
              <span className="font-mono text-xl font-bold">{formatTime(timeLeft)}</span>
           </div>
           <button 
             onClick={handleFinish}
             className="bg-white text-gray-900 px-6 py-2 rounded-lg font-black text-sm hover:bg-blue-50 transition-colors shadow-lg"
           >
             FINISH TEST
           </button>
        </div>
      </div>

      <div className="flex flex-grow overflow-hidden">
        {/* Sidebar Question Nav */}
        <div className="w-20 sm:w-72 border-r border-gray-100 bg-gray-50/30 overflow-y-auto hidden md:block">
           <div className="p-6">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Question Palette</h4>
              <div className="grid grid-cols-4 gap-3">
                 {[...Array(20)].map((_, i) => (
                   <div 
                    key={i} 
                    onClick={() => { setCurrentIdx(i + 1); loadQuestion(); }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border-2 cursor-pointer transition-all ${
                      i + 1 === currentIdx 
                      ? 'border-blue-600 bg-blue-600 text-white shadow-lg' 
                      : i + 1 < currentIdx ? 'border-green-200 bg-green-50 text-green-600' : 'border-gray-200 bg-white text-gray-400 hover:border-gray-300'
                    }`}
                   >
                     {i + 1}
                   </div>
                 ))}
              </div>
              <div className="mt-10 space-y-4">
                 <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                    <div className="w-3 h-3 bg-blue-600 rounded-sm"></div> Current
                 </div>
                 <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div> Answered
                 </div>
                 <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                    <div className="w-3 h-3 bg-white border-2 border-gray-200 rounded-sm"></div> Pending
                 </div>
              </div>
           </div>
        </div>

        {/* Main Exam Area */}
        <div className="flex-grow overflow-y-auto bg-gray-50/50 p-6 sm:p-12">
           <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                 <div className="p-8 sm:p-12">
                    <div className="flex items-center justify-between mb-8">
                       <span className="px-4 py-1.5 bg-blue-50 text-blue-700 text-xs font-black rounded-full border border-blue-100 uppercase tracking-widest">
                         Item {currentIdx} of 20
                       </span>
                       <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-orange-500 transition-colors">
                          <Flag className="w-4 h-4" /> FLAG QUESTION
                       </button>
                    </div>

                    <div className="prose prose-blue max-w-none">
                       <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-8">
                         {question?.questionText}
                       </h2>
                       {question?.context && (
                         <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-blue-600 mb-8 font-medium text-gray-700 italic">
                           {question.context}
                         </div>
                       )}
                    </div>

                    <div className="mt-12">
                      {question?.type === 'multiple_choice' && question.options ? (
                        <div className="space-y-4">
                          {question.options.map((option, idx) => (
                            <button
                              key={idx}
                              onClick={() => setUserAnswer(option)}
                              disabled={!!result}
                              className={`
                                w-full text-left p-6 rounded-2xl border-2 transition-all duration-200 group
                                ${userAnswer === option
                                  ? 'border-blue-600 bg-blue-50/30 shadow-md ring-2 ring-blue-100'
                                  : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                                }
                              `}
                            >
                              <div className="flex items-center">
                                <div className={`
                                  w-7 h-7 rounded-lg border-2 flex items-center justify-center mr-5 transition-all
                                  ${userAnswer === option ? 'border-blue-600 bg-blue-600 text-white shadow-lg' : 'border-gray-200 bg-white text-gray-300 group-hover:border-blue-300'}
                                `}>
                                  <span className="text-xs font-black">{String.fromCharCode(65 + idx)}</span>
                                </div>
                                <span className={`text-lg ${userAnswer === option ? 'text-blue-900 font-bold' : 'text-gray-700 font-medium'}`}>
                                  {option}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <textarea
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            disabled={!!result}
                            placeholder="Type your response here..."
                            className="w-full h-80 p-8 rounded-3xl border-2 border-gray-100 focus:border-blue-500 focus:ring-8 focus:ring-blue-50 resize-none text-xl leading-relaxed transition-all duration-300 shadow-inner bg-gray-50/30"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-100 pt-10">
                       <div className="flex gap-4">
                          <button 
                            disabled={currentIdx === 1}
                            onClick={() => { setCurrentIdx(prev => prev - 1); loadQuestion(); }}
                            className="px-6 py-3 bg-white border-2 border-gray-100 rounded-xl font-bold text-gray-400 hover:border-gray-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            PREVIOUS
                          </button>
                          <button 
                            onClick={handleNext}
                            className="px-6 py-3 bg-white border-2 border-gray-100 rounded-xl font-bold text-gray-400 hover:border-gray-200 transition-all"
                          >
                            SKIP ITEM
                          </button>
                       </div>
                       
                       {!result ? (
                         <button
                            onClick={handleSubmit}
                            disabled={!userAnswer || grading}
                            className={`
                              flex items-center px-12 py-4 rounded-2xl font-black text-white transition-all duration-300 shadow-xl
                              ${!userAnswer || grading 
                                ? 'bg-gray-200 cursor-not-allowed text-gray-400' 
                                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200 active:scale-95'
                              }
                            `}
                          >
                            {grading ? (
                              <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                              <>GENERATE AI SCORE <ChevronRight className="w-5 h-5 ml-2" /></>
                            )}
                         </button>
                       ) : (
                         <div className="flex gap-4">
                           <button onClick={handleNext} className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black shadow-lg hover:bg-black transition-all">
                             {currentIdx === 20 ? 'FINISH TEST' : 'NEXT QUESTION'}
                           </button>
                         </div>
                       )}
                    </div>
                 </div>
              </div>

              {result && (
                <div className="bg-white rounded-3xl border-2 border-blue-100 shadow-2xl p-10 animate-slide-up relative overflow-hidden mb-20">
                  <div className="absolute top-0 right-0 p-10 opacity-5">
                     <Sparkles className="w-40 h-40 text-blue-600" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-10 mb-10">
                       <div className="relative">
                          <svg className="w-32 h-32 transform -rotate-90">
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                            <circle 
                              cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                              strokeDasharray={364}
                              strokeDashoffset={364 - (364 * result.score) / 100}
                              className={`${result.score >= 70 ? 'text-green-500' : 'text-orange-500'} transition-all duration-1000 ease-out`}
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                             <span className="text-3xl font-black text-gray-900">{result.score}%</span>
                          </div>
                       </div>
                       <div>
                          <h2 className="text-4xl font-black text-gray-900 mb-2">Detailed AI Analytics</h2>
                          <p className="text-lg text-gray-500 font-medium">Your response has been benchmarked against official examiners standards for {examType}.</p>
                       </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                       <div className="bg-gray-50 rounded-2xl p-8">
                          <div className="flex items-center gap-3 mb-4">
                             <AlertCircle className="w-6 h-6 text-blue-600" />
                             <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight">Examiner Feedback</h4>
                          </div>
                          <p className="text-gray-700 leading-relaxed font-medium">{result.feedback}</p>
                       </div>
                       <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-xl shadow-blue-100">
                          <div className="flex items-center gap-3 mb-4">
                             <Sparkles className="w-6 h-6 text-blue-200" />
                             <h4 className="text-lg font-black uppercase tracking-tight">Model Response</h4>
                          </div>
                          <p className="text-blue-50 leading-relaxed font-medium italic">"{result.suggestedImprovement}"</p>
                       </div>
                    </div>
                  </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default MockTestInterface;
