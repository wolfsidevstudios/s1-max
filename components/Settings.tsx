import React, { useState, useEffect } from 'react';
import { Save, Shield, Key, ExternalLink, CheckCircle2 } from 'lucide-react';

const Settings: React.FC = () => {
  const [vercelToken, setVercelToken] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('vercel_token');
    if (savedToken) {
      setVercelToken(savedToken);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('vercel_token', vercelToken);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="flex-1 h-full bg-white overflow-y-auto">
      <div className="max-w-3xl mx-auto py-12 px-6">
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Settings</h1>
          <p className="text-gray-500">Manage your deployment configurations and API keys.</p>
        </div>

        <div className="space-y-6">
          {/* Vercel Integration Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black rounded-lg">
                  <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 1155 1000" xmlns="http://www.w3.org/2000/svg">
                    <path d="M577.344 0L1154.69 1000H0L577.344 0Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Vercel Deployment</h3>
                  <p className="text-sm text-gray-500">Connect your Vercel account to deploy apps instantly.</p>
                </div>
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">
                Recommended
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vercel Access Token
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <input 
                    type="password" 
                    value={vercelToken}
                    onChange={(e) => setVercelToken(e.target.value)}
                    placeholder="ex: N8...a3f"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none font-mono text-sm"
                  />
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <Shield size={12} />
                  <span>Your token is stored locally in your browser.</span>
                  <a href="https://vercel.com/account/tokens" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 ml-2">
                    Get a token <ExternalLink size={10} />
                  </a>
                </div>
              </div>

              <div className="flex justify-end">
                <button 
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isSaved 
                      ? 'bg-green-500 text-white shadow-lg shadow-green-200 scale-105' 
                      : 'bg-black text-white hover:bg-gray-800 shadow-md'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle2 size={18} /> Saved!
                    </>
                  ) : (
                    <>
                      <Save size={18} /> Save Token
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Other Settings Placeholder */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 opacity-60 grayscale pointer-events-none">
            <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-gray-100 rounded-lg">
                 <Shield size={20} className="text-gray-500" />
               </div>
               <h3 className="text-lg font-semibold text-gray-900">Private Registry</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">Configure custom npm registries for enterprise packages.</p>
            <div className="h-10 bg-gray-100 rounded-xl w-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;