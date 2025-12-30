
import React, { useState } from 'react';
import { Users, BarChart3, Globe2, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react';

const Institutions: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const features = [
    { title: "Smart Student Analytics", desc: "Track progress across all modules with heatmaps and prediction scores.", icon: <BarChart3 className="w-8 h-8" /> },
    { title: "Team Management", desc: "Easily manage thousands of students and teachers with granular permissions.", icon: <Users className="w-8 h-8" /> },
    { title: "White-Labeling", desc: "Your branding, your logo. Offer the platform as your own premium product.", icon: <Globe2 className="w-8 h-8" /> },
    { title: "Secure & Reliable", desc: "Enterprise-grade security and 99.9% uptime for high-stakes testing.", icon: <ShieldCheck className="w-8 h-8" /> },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <span className="px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-black rounded-full border border-blue-500/20 uppercase tracking-widest mb-8">
            Enterprise Solutions
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white max-w-4xl tracking-tight leading-tight mb-8">
            Empower Your <span className="text-blue-500">Coaching Center</span> with AI
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-12 font-medium">
            Join 500+ global institutions using PrepMaster to automate grading and boost student scores by 30%.
          </p>
          <a href="#demo-form" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-2xl hover:shadow-blue-500/20">
            Request Institutional Demo
          </a>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-gray-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:-translate-y-2">
                {f.icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">{f.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div id="demo-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-blue-600 rounded-[3rem] p-12 sm:p-20 text-center shadow-2xl relative overflow-hidden transition-all duration-500">
          <div className="relative z-10">
            {!submitted ? (
              <>
                <h2 className="text-4xl font-black text-white mb-6">Ready to Scale Your Success?</h2>
                <p className="text-blue-100 text-xl mb-12 font-medium">Our enterprise team will reach out within 12 hours.</p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email Address" 
                    className="flex-grow px-8 py-5 rounded-2xl text-lg font-bold outline-none focus:ring-4 focus:ring-blue-400 shadow-lg text-gray-900" 
                  />
                  <button type="submit" className="bg-gray-900 text-white px-8 py-5 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-lg">
                    Submit
                  </button>
                </form>
              </>
            ) : (
              <div className="animate-fade-in flex flex-col items-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-black text-white mb-4">Request Received!</h2>
                <p className="text-blue-100 text-xl font-medium">An expert will contact you at {email} shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-white/70 hover:text-white font-bold transition-colors"
                >
                  Send another request
                </button>
              </div>
            )}
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Institutions;
