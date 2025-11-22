import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Layout, Terminal } from 'lucide-react';

interface LandingPageProps {
  onStart: (prompt: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim()) {
      onStart(input);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const suggestions = [
    {
      icon: <Layout className="text-blue-500" size={18} />,
      title: "Landing Page",
      prompt: "Build a high-converting landing page for a SaaS product with a dark mode aesthetic, feature grid, and pricing section."
    },
    {
      icon: <Zap className="text-amber-500" size={18} />,
      title: "Dashboard",
      prompt: "Create a modern analytics dashboard with a sidebar, data visualization charts using Recharts, and a recent activity feed."
    },
    {
      icon: <Terminal className="text-purple-500" size={18} />,
      title: "Todo App",
      prompt: "Make a minimalist todo application with drag-and-drop functionality, categories, and local storage persistence."
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-50/50 blur-[120px]"></div>
      </div>

      <div className="w-full max-w-4xl z-10 flex flex-col items-center text-center">
        
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
           <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
           <span className="text-xs font-semibold text-gray-600 tracking-wide uppercase">v2.0 Model Active</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
          What do you want <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500">to build today?</span>
        </h1>

        <p className="text-lg text-gray-500 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          S1 Max is your AI Full Stack Engineer. Describe your idea, and watch it come to life with code, styling, and deployment built-in.
        </p>

        {/* Input Area */}
        <div className="w-full max-w-2xl relative group animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
           <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 via-purple-100 to-blue-100 rounded-[28px] blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
           <div className="relative bg-white rounded-3xl shadow-[0_8px_40px_-10px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)]">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your app... (e.g., 'A recipe finder with a search bar and favorites')"
                className="w-full p-6 pb-16 bg-transparent border-none focus:ring-0 resize-none text-lg text-gray-900 placeholder:text-gray-300 font-medium"
                rows={3}
                autoFocus
              />
              
              <div className="absolute bottom-3 right-3">
                <button 
                  onClick={() => handleSubmit()}
                  disabled={!input.trim()}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${input.trim() ? 'bg-black text-white hover:bg-gray-800 shadow-md transform hover:-translate-y-0.5' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                  <Sparkles size={16} />
                  Start Building
                </button>
              </div>
           </div>
        </div>

        {/* Suggestions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
           {suggestions.map((s, i) => (
             <button
               key={i}
               onClick={() => onStart(s.prompt)}
               className="flex flex-col items-start p-4 bg-white border border-gray-200/60 rounded-2xl hover:border-gray-300 hover:shadow-lg hover:shadow-gray-100/50 transition-all duration-300 group text-left"
             >
                <div className="p-2 bg-gray-50 rounded-lg mb-3 group-hover:scale-110 transition-transform duration-300">
                  {s.icon}
                </div>
                <div className="font-semibold text-gray-900 mb-1 text-sm">{s.title}</div>
                <div className="text-xs text-gray-500 line-clamp-2">{s.prompt}</div>
             </button>
           ))}
        </div>

      </div>
      
      {/* Footer */}
      <div className="absolute bottom-6 text-center text-xs text-gray-400">
        S1 Max can generate incorrect code. Always review before deploying.
      </div>
    </div>
  );
};

export default LandingPage;