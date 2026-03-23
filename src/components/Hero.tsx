import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-100 via-slate-50 to-white"></div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-200 opacity-50 blur-3xl mix-blend-multiply animate-blob"></div>
      <div className="absolute top-40 left-10 -ml-20 w-72 h-72 rounded-full bg-indigo-200 opacity-50 blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8">
          Build the future with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">
            Intelligent Agents
          </span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10">
          Supercharge your workflow by integrating seamlessly with cutting-edge AI technologies. Experience unparalleled productivity and design.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full text-lg font-semibold transition-all transform hover:-translate-y-1 hover:shadow-xl">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 hover:text-primary-600 border border-slate-200 rounded-full text-lg font-semibold transition-all hover:border-primary-300 hover:shadow-md">
            View Live Demo
          </button>
        </div>
        
        {/* Mockup Image Area */}
        <div className="mt-16 sm:mt-24 relative max-w-5xl mx-auto">
          <div className="rounded-2xl bg-white/40 ring-1 ring-white/60 backdrop-blur-3xl shadow-2xl p-2 md:p-4">
            <div className="rounded-xl overflow-hidden aspect-video bg-slate-800 flex items-center justify-center relative relative group">
              {/* Fake dashboard UI */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="h-10 border-b border-slate-700 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <div className="p-8 flex items-center justify-center h-full">
                  <p className="text-slate-400 font-mono text-lg animate-pulse">&gt; System initialized...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
