import React, { useMemo, useState } from 'react';
import { ViewMode, FileMap } from '../types';
import { Monitor, Code, Smartphone, Sparkles, Loader2, Rocket, ExternalLink, CheckCircle2, AlertTriangle, RotateCcw, RotateCw, Save } from 'lucide-react';
import { 
  SandpackProvider, 
  SandpackLayout, 
  SandpackPreview, 
  SandpackCodeEditor, 
  SandpackFileExplorer,
  useSandpack
} from "@codesandbox/sandpack-react";

interface PreviewPaneProps {
  activeTab: ViewMode;
  setActiveTab: (mode: ViewMode) => void;
  files: FileMap;
  onErrorFix: (error: string) => void;
  isGenerating: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onSave?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

// Custom component to capture errors from Sandpack context
const ErrorListener = ({ onErrorFix }: { onErrorFix: (error: string) => void }) => {
  const { listen } = useSandpack();

  React.useEffect(() => {
    const unsubscribe = listen((msg: any) => {
      if (msg.type === 'action' && msg.action === 'show-error') {
        console.log("Sandpack Error:", msg);
      }
    });
    return unsubscribe;
  }, [listen]);

  return null;
};

const PreviewPane: React.FC<PreviewPaneProps> = ({ 
  activeTab, 
  setActiveTab, 
  files, 
  onErrorFix, 
  isGenerating,
  onUndo,
  onRedo,
  onSave,
  canUndo,
  canRedo
}) => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [deployStatus, setDeployStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle');
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const [deployError, setDeployError] = useState<string | null>(null);

  // Automatically detect dependencies from the code content
  const dependencies = useMemo(() => {
    // CRITICAL: Pin React versions to avoid Sandpack/React 18 mismatch errors (reading 'S')
    const deps: Record<string, string> = {
      "react": "^18.2.0",
      "react-dom": "^18.2.0",
      "lucide-react": "latest",
      "framer-motion": "latest",
      "clsx": "latest",
      "tailwind-merge": "latest",
      "react-router-dom": "latest",
      "date-fns": "latest"
    };

    Object.values(files).forEach((content) => {
      // Explicitly cast content to string to avoid type errors
      const strContent = typeof content === 'string' ? content : '';
      // Regex to find import from "package-name"
      const regex = /from\s+['"]([^'"]+)['"]/g;
      let match;
      while ((match = regex.exec(strContent)) !== null) {
        const pkg = match[1];
        // Skip relative imports and core react packages
        if (!pkg.startsWith('.') && !pkg.startsWith('/') && pkg !== 'react' && pkg !== 'react-dom') {
          const parts = pkg.split('/');
          let pkgName = parts[0];
          if (pkg.startsWith('@') && parts.length > 1) {
            pkgName = `${parts[0]}/${parts[1]}`;
          }
          deps[pkgName] = 'latest';
        }
      }
    });

    return deps;
  }, [files]);

  // Prepare files for Sandpack
  const sandpackFiles = useMemo(() => ({
    ...files,
    '/index.html': {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>App</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
      hidden: true
    },
    // If App.tsx exists but index.tsx doesn't, create the mount point
    ...(!files['/index.tsx'] && !files['index.tsx'] ? {
      '/index.tsx': {
        code: `import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
        hidden: true
      }
    } : {}),
    // Add a basic CSS file if missing
    ...(!files['/styles.css'] && !files['styles.css'] ? {
      '/styles.css': {
        code: `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}`,
        hidden: true
      }
    } : {})
  }), [files]);

  const handleDeploy = async () => {
    const token = localStorage.getItem('vercel_token');
    
    if (!token) {
      alert("Please add your Vercel Token in Settings to deploy.");
      return;
    }

    setDeployStatus('deploying');
    setDeployError(null);

    try {
      // Prepare files for Vercel API
      const filesPayload = Object.entries(sandpackFiles).map(([name, file]) => ({
        file: name.startsWith('/') ? name.slice(1) : name,
        data: typeof file === 'string' ? file : (file as any).code
      }));

      // Ensure package.json exists
      if (!filesPayload.find(f => f.file === 'package.json')) {
        filesPayload.push({
          file: 'package.json',
          data: JSON.stringify({
            name: "s1-max-app",
            version: "0.1.0",
            dependencies: dependencies,
            scripts: { "start": "react-scripts start", "build": "react-scripts build" }
          })
        });
      }

      // 1. Create Deployment
      const response = await fetch('https://api.vercel.com/v13/deployments', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 's1-max-project-' + Math.random().toString(36).substring(7),
          files: filesPayload,
          projectSettings: {
            framework: 'create-react-app'
          }
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Deployment failed');
      }

      setDeployedUrl(`https://${data.url}`);
      setDeployStatus('success');

    } catch (error: any) {
      console.error("Deployment error:", error);
      setDeployError(error.message);
      setDeployStatus('error');
    }
  };

  // Custom theme to match S1 Max aesthetic (Clean White)
  const customTheme = {
    colors: {
      surface1: '#ffffff',
      surface2: '#f4f4f5', // Zinc-100
      surface3: '#e4e4e7', // Zinc-200
      clickable: '#71717a', // Zinc-500
      base: '#18181b', // Zinc-900
      disabled: '#a1a1aa', // Zinc-400
      hover: '#18181b', // Black
      accent: '#000000', // Black
      error: '#ef4444',
      errorSurface: '#fef2f2',
    },
    syntax: {
      keyword: '#ec4899', // Pink-500
      property: '#3b82f6', // Blue-500
      plain: '#18181b', // Zinc-900
      static: '#f59e0b', // Amber-500
      string: '#10b981', // Emerald-500
      definition: '#8b5cf6', // Violet-500
      tag: '#3b82f6', // Blue-500
    },
    font: {
      body: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace',
      size: '13px',
      lineHeight: '20px',
    },
  };

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200/80 overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.03)]">
      
      {/* Toolbar */}
      <div className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-5 shadow-sm z-10 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-gray-100/80 p-1 rounded-xl gap-1 mr-2">
            <button 
              onClick={() => setActiveTab(ViewMode.PREVIEW)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${activeTab === ViewMode.PREVIEW ? 'bg-white text-black shadow-sm scale-[1.02]' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'}`}
            >
              <Monitor size={14} /> Preview
            </button>
            <button 
              onClick={() => setActiveTab(ViewMode.CODE)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${activeTab === ViewMode.CODE ? 'bg-white text-black shadow-sm scale-[1.02]' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'}`}
            >
              <Code size={14} /> Code
            </button>
          </div>

          {/* Version Control Tools */}
          <div className="flex items-center border-l border-gray-100 pl-3 gap-1">
            <button 
              onClick={onUndo}
              disabled={!canUndo}
              className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              title="Undo"
            >
              <RotateCcw size={16} />
            </button>
            <button 
              onClick={onRedo}
              disabled={!canRedo}
              className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              title="Redo"
            >
              <RotateCw size={16} />
            </button>
            <button 
              onClick={onSave}
              className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition-colors ml-1"
              title="Save Project"
            >
              <Save size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
             {/* Device Toggles */}
             {activeTab === ViewMode.PREVIEW && (
               <div className="flex bg-gray-100/50 p-1 rounded-lg border border-gray-100">
                  <button 
                    onClick={() => setDevice('desktop')}
                    className={`p-1.5 rounded-md transition-all ${device === 'desktop' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    title="Desktop View"
                  >
                    <Monitor size={16} />
                  </button>
                  <button 
                    onClick={() => setDevice('mobile')}
                    className={`p-1.5 rounded-md transition-all ${device === 'mobile' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    title="Mobile View"
                  >
                    <Smartphone size={16} />
                  </button>
               </div>
             )}

             {/* Deploy Button */}
             <div className="pl-2 border-l border-gray-100">
                {deployStatus === 'success' ? (
                  <a 
                    href={deployedUrl!} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-200 transition-all"
                  >
                    <CheckCircle2 size={14} /> Live
                    <ExternalLink size={12} />
                  </a>
                ) : deployStatus === 'error' ? (
                  <button 
                    onClick={() => setDeployStatus('idle')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-200 transition-all"
                    title={deployError || "Deployment failed"}
                  >
                    <AlertTriangle size={14} /> Failed
                  </button>
                ) : (
                  <button 
                    onClick={handleDeploy}
                    disabled={deployStatus === 'deploying'}
                    className={`flex items-center gap-2 px-4 py-1.5 bg-black text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition-all shadow-sm hover:shadow-md ${deployStatus === 'deploying' ? 'opacity-80 cursor-wait' : ''}`}
                  >
                    {deployStatus === 'deploying' ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Deploying...
                      </>
                    ) : (
                      <>
                        <Rocket size={14} /> Deploy
                      </>
                    )}
                  </button>
                )}
             </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative bg-[#fafafa] overflow-hidden">
        {Object.keys(files).length > 0 ? (
          <SandpackProvider 
            template="react-ts"
            theme={customTheme}
            files={sandpackFiles}
            customSetup={{
              dependencies: dependencies
            }}
            options={{
              externalResources: ["https://cdn.tailwindcss.com"],
              classes: {
                "sp-layout": "h-full",
                "sp-wrapper": "h-full",
                "sp-preview-iframe": "h-full",
              }
            }}
            className="h-full w-full"
          >
            <SandpackLayout className="h-full w-full border-none bg-transparent rounded-none">
              
              {/* Generating Overlay */}
              {isGenerating && (
                <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black animate-pulse" size={20} />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-600 animate-pulse">S1 Max is coding...</p>
                </div>
              )}
              
              <ErrorListener onErrorFix={onErrorFix} />

              {activeTab === ViewMode.PREVIEW ? (
                <div className={`w-full h-full flex items-center justify-center p-4 transition-all duration-500 ${device === 'mobile' ? 'py-8' : 'p-0'}`}>
                   <div className={`bg-white w-full h-full shadow-sm transition-all duration-500 overflow-hidden relative ${device === 'mobile' ? 'max-w-[375px] max-h-[667px] rounded-[40px] border-[8px] border-gray-900 shadow-2xl ring-4 ring-gray-100' : ''}`}>
                     {device === 'mobile' && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-xl z-20"></div>}
                     
                     <SandpackPreview 
                       showNavigator={device === 'desktop'} 
                       showRefreshButton={true}
                       showOpenInCodeSandbox={false}
                       className="h-full"
                     />
                   </div>
                </div>
              ) : (
                 <div className="h-full w-full flex">
                    <div className="w-64 hidden md:block h-full border-r border-gray-200 bg-white">
                       <SandpackFileExplorer />
                    </div>
                    <div className="flex-1 h-full">
                       <SandpackCodeEditor 
                         showTabs 
                         showLineNumbers 
                         showInlineErrors 
                         wrapContent 
                         closableTabs
                         className="h-full"
                       />
                    </div>
                 </div>
              )}
            </SandpackLayout>
          </SandpackProvider>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-10 text-center space-y-6">
             <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center shadow-inner mb-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent opacity-50"></div>
                <div className="w-10 h-10 bg-gradient-to-tr from-black to-gray-600 rounded-xl shadow-lg flex items-center justify-center">
                  <Loader2 className="text-white animate-spin-slow" size={20} />
                </div>
             </div>
             <div className="max-w-md space-y-2">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Ready to Build</h3>
                <p className="text-gray-500">
                  Ask S1 Max to generate a UI, and the Sandpack preview will appear here instantly.
                </p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewPane;