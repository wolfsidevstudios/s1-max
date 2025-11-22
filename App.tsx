
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import PreviewPane from './components/PreviewPane';
import Settings from './components/Settings';
import Projects from './components/Projects';
import LandingPage from './components/LandingPage';
import { Message, ViewMode, FileMap, Page, Project } from './types';
import { sendMessageToGemini } from './services/geminiService';
import { 
  Send, Paperclip, ArrowUp, Mic, X, Image as ImageIcon, Loader2, 
  Database, Globe, Palette, CreditCard, Lock, Mail, Box, Zap, Sparkles, CheckCircle2 
} from 'lucide-react';

const IMGBB_API_KEY = '6d207e02198a847aa98d0a2a901485a5';

interface IntegrationField {
  key: string;
  label: string;
  type: 'text' | 'password';
  placeholder: string;
}

interface Integration {
  name: string;
  icon: React.ReactNode;
  desc: string;
  color: string;
  bg: string;
  fields: IntegrationField[];
}

const INTEGRATIONS: Integration[] = [
  { 
    name: 'Supabase', 
    icon: <Database size={20} />, 
    desc: 'Backend & Auth', 
    color: 'text-green-600', 
    bg: 'bg-green-100',
    fields: [
      { key: 'supabaseUrl', label: 'Project URL', type: 'text', placeholder: 'https://your-project.supabase.co' },
      { key: 'supabaseKey', label: 'Anon Public Key', type: 'password', placeholder: 'eyJ...' }
    ]
  },
  { 
    name: 'Firebase', 
    icon: <Box size={20} />, 
    desc: 'Google Backend', 
    color: 'text-amber-600', 
    bg: 'bg-amber-100',
    fields: [
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 'AIza...' },
      { key: 'authDomain', label: 'Auth Domain', type: 'text', placeholder: 'project-id.firebaseapp.com' },
      { key: 'projectId', label: 'Project ID', type: 'text', placeholder: 'project-id' }
    ]
  },
  { 
    name: 'Tailwind', 
    icon: <Palette size={20} />, 
    desc: 'Styling Engine', 
    color: 'text-cyan-600', 
    bg: 'bg-cyan-100',
    fields: [] 
  },
  { 
    name: 'Framer', 
    icon: <Zap size={20} />, 
    desc: 'Animations', 
    color: 'text-pink-600', 
    bg: 'bg-pink-100',
    fields: [] 
  },
  { 
    name: 'Stripe', 
    icon: <CreditCard size={20} />, 
    desc: 'Payments', 
    color: 'text-indigo-600', 
    bg: 'bg-indigo-100',
    fields: [
       { key: 'publishableKey', label: 'Publishable Key', type: 'text', placeholder: 'pk_test_...' },
       { key: 'secretKey', label: 'Secret Key', type: 'password', placeholder: 'sk_test_...' }
    ] 
  },
  { 
    name: 'Clerk', 
    icon: <Lock size={20} />, 
    desc: 'Authentication', 
    color: 'text-purple-600', 
    bg: 'bg-purple-100',
    fields: [
      { key: 'publishableKey', label: 'Publishable Key', type: 'text', placeholder: 'pk_test_...' }
    ] 
  },
  { 
    name: 'Resend', 
    icon: <Mail size={20} />, 
    desc: 'Email API', 
    color: 'text-slate-600', 
    bg: 'bg-slate-100',
    fields: [
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 're_...' }
    ]
  },
  { 
    name: 'Vercel', 
    icon: <Globe size={20} />, 
    desc: 'Deployment', 
    color: 'text-black', 
    bg: 'bg-gray-200',
    fields: [
      { key: 'token', label: 'Access Token', type: 'password', placeholder: 'Your Vercel Token' }
    ] 
  },
];

const DEFAULT_CODE = `import React from 'react';
import { Rocket, Code2, Zap, Layout, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-blue-100">
      {/* Navigation */}
      <nav className="border-b border-zinc-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              S1
            </div>
            <span>Max</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-black transition-colors">Features</a>
            <a href="#" className="hover:text-black transition-colors">Showcase</a>
            <a href="#" className="hover:text-black transition-colors">Pricing</a>
            <button className="bg-black text-white px-4 py-2 rounded-full hover:bg-zinc-800 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-medium text-zinc-600 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            v2.0 Release is live
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-500 pb-2"
          >
            Build software at <br />
            lightspeed.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Create production-ready applications in seconds with the world's most advanced AI architect. No setup required.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-2xl font-semibold hover:scale-105 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2 group">
              <Rocket size={20} className="group-hover:-translate-y-1 transition-transform" />
              Start Building
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-2xl font-semibold hover:bg-zinc-50 transition-all flex items-center justify-center gap-2">
              <Code2 size={20} />
              View Documentation
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-zinc-50/50 border-t border-zinc-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="text-amber-500" />,
                title: "Instant Preview",
                desc: "See your changes in real-time as you code with our lightning-fast virtual bundler."
              },
              {
                icon: <Layout className="text-blue-500" />,
                title: "Modern UI Kit",
                desc: "Built-in access to premium Tailwind components and Lucide icons."
              },
              {
                icon: <Shield className="text-green-500" />,
                title: "Enterprise Secure",
                desc: "Your code runs locally in a sandboxed environment for maximum security."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-zinc-900">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
                <div className="mt-6 flex items-center text-sm font-medium text-zinc-900 cursor-pointer group">
                  Learn more <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}`;

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  // Default to HOME page
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [activeTab, setActiveTab] = useState<ViewMode>(ViewMode.PREVIEW);
  const [input, setInput] = useState('');
  const [showIntegrations, setShowIntegrations] = useState(false);
  
  // Integration Credentials State
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [credentialValues, setCredentialValues] = useState<Record<string, string>>({});

  const [isGenerating, setIsGenerating] = useState(false);
  const [files, setFiles] = useState<FileMap>({
    'App.tsx': DEFAULT_CODE
  });
  const [history, setHistory] = useState<FileMap[]>([{ 'App.tsx': DEFAULT_CODE }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [savedProjects, setSavedProjects] = useState<Project[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Image Upload State
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'model',
      content: "# Welcome to S1 Max 🚀\n\nI'm your AI Architect. I'm ready to build something amazing.\n\n**What's on your mind?**\n- A sleek landing page\n- A modern dashboard\n- A complex interactive form",
      timestamp: Date.now()
    }
  ]);

  // Load projects from local storage on mount
  useEffect(() => {
    const storedProjects = localStorage.getItem('s1_projects');
    if (storedProjects) {
      try {
        setSavedProjects(JSON.parse(storedProjects));
      } catch (e) {
        console.error("Failed to load projects", e);
      }
    }
  }, []);

  // --- Auto-Save Logic ---
  useEffect(() => {
    // Skip saving if empty or if it's just the default code on initial load (without user interaction)
    if (Object.keys(files).length === 0) return;
    if (files['App.tsx'] === DEFAULT_CODE && messages.length <= 1) return;

    const timestamp = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (currentProjectId) {
      // Update existing project
      setSavedProjects(prev => {
        const updated = prev.map(p => 
          p.id === currentProjectId 
            ? { ...p, files, updatedAt: timestamp }
            : p
        );
        localStorage.setItem('s1_projects', JSON.stringify(updated));
        return updated;
      });
    } else {
      // Create new project automatically
      const newId = Date.now().toString();
      const newProject: Project = {
        id: newId,
        name: "Untitled Project", // Default name, user can rename later
        updatedAt: timestamp,
        status: 'building',
        framework: 'React',
        files
      };
      setSavedProjects(prev => {
        const updated = [newProject, ...prev];
        localStorage.setItem('s1_projects', JSON.stringify(updated));
        return updated;
      });
      setCurrentProjectId(newId);
    }
  }, [files]);

  const scrollToBottom = () => {
    if (currentPage === Page.WORKSPACE) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentPage]);

  // --- Version Control Logic ---

  const addToHistory = (newFiles: FileMap) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newFiles);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setFiles(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setFiles(history[newIndex]);
    }
  };

  const handleRestore = (snapshot: FileMap) => {
    setFiles(snapshot);
    addToHistory(snapshot);
    setActiveTab(ViewMode.PREVIEW);
  };

  // --- Project Management Logic ---

  const handleRenameProject = () => {
    const currentProject = savedProjects.find(p => p.id === currentProjectId);
    const defaultName = currentProject ? currentProject.name : "My Awesome App";
    
    const projectName = prompt("Rename Project:", defaultName);
    if (!projectName) return;

    if (currentProjectId) {
      setSavedProjects(prev => {
        const updated = prev.map(p => 
          p.id === currentProjectId 
            ? { ...p, name: projectName }
            : p
        );
        localStorage.setItem('s1_projects', JSON.stringify(updated));
        return updated;
      });
    }
  };

  const loadProject = (project: Project) => {
    setCurrentProjectId(project.id);
    setFiles(project.files);
    setHistory([project.files]);
    setHistoryIndex(0);
    setCurrentPage(Page.WORKSPACE);
    setActiveTab(ViewMode.PREVIEW);
    setMessages([{
        id: Date.now().toString(),
        role: 'model',
        content: `# Project Loaded: ${project.name} 📂\n\nI've loaded your project. What would you like to change?`,
        timestamp: Date.now()
    }]);
  };

  const deleteProject = (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const updatedProjects = savedProjects.filter(p => p.id !== id);
      setSavedProjects(updatedProjects);
      localStorage.setItem('s1_projects', JSON.stringify(updatedProjects));
      if (currentProjectId === id) {
        setCurrentProjectId(null);
        setFiles({});
        handleNewChat();
      }
    }
  };

  // --- Parsing & AI Logic ---

  const parseFiles = (content: string): FileMap | null => {
    const regex = /<file name="(.*?)">([\s\S]*?)<\/file>/g;
    const newFiles: FileMap = {};
    let match;
    let found = false;

    while ((match = regex.exec(content)) !== null) {
      const fileName = match[1];
      const fileContent = match[2].trim();
      newFiles[fileName] = fileContent;
      found = true;
    }

    return found ? newFiles : null;
  };

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    // Only process if it's an AI message, not thinking, and we haven't already attached the file state
    if (lastMessage && lastMessage.role === 'model' && !lastMessage.isThinking && !lastMessage.fileState) {
      const extractedFiles = parseFiles(lastMessage.content);
      if (extractedFiles && Object.keys(extractedFiles).length > 0) {
        // Merge new files with existing files
        const updatedFiles = { ...files, ...extractedFiles };
        setFiles(updatedFiles);
        addToHistory(updatedFiles);
        setActiveTab(ViewMode.PREVIEW);

        // Update the message to include the file snapshot for restoration
        setMessages(prev => prev.map(msg => 
            msg.id === lastMessage.id 
              ? { ...msg, fileState: updatedFiles }
              : msg
        ));
      }
    }
  }, [messages]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const uploadImageToHost = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        return data.data.url;
      }
      return null;
    } catch (error) {
      console.error("Image upload failed:", error);
      return null;
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Input Handling
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    
    // Check for slash command - only if specifically just "/" or starts with "/" and whitespace isn't next (to allow filters later)
    if (val.trim() === '/') {
      setShowIntegrations(true);
    } else {
      setShowIntegrations(false);
    }
  };

  const handleIntegrationSelect = (integration: Integration) => {
    if (integration.fields.length > 0) {
      // Open credentials modal
      setSelectedIntegration(integration);
      setCredentialValues({});
      setShowIntegrations(false);
    } else {
      // No credentials needed, just insert command
      setInput(`Setup ${integration.name} integration for this project. `);
      setShowIntegrations(false);
    }
  };

  const submitCredentials = () => {
    if (!selectedIntegration) return;
    
    // Construct config string safely
    const config = Object.entries(credentialValues)
      .map(([key, val]) => `${key}: ${val}`)
      .join('\n');
      
    const prompt = `Setup ${selectedIntegration.name} integration for this project.\n\nUse these credentials/configuration:\n${config}\n\nPlease configure the necessary files. If you generate imports for new components, you MUST generate the full code for those components.`;
    
    handleSubmit(undefined, prompt);
    setSelectedIntegration(null);
    setCredentialValues({});
  };

  // Called from Landing Page
  const handleStartBuilding = (prompt: string) => {
     setCurrentPage(Page.WORKSPACE);
     handleSubmit(undefined, prompt);
  };

  const handleSubmit = async (e?: React.FormEvent, overrideInput?: string) => {
    e?.preventDefault();
    let textToSend = overrideInput || input;
    
    if ((!textToSend.trim() && !selectedImage) || isGenerating || isUploading) return;

    // Ensure we are on the workspace page when sending a message
    if (currentPage !== Page.WORKSPACE) {
      setCurrentPage(Page.WORKSPACE);
    }

    setIsGenerating(true);
    setShowIntegrations(false); // Close menu if open

    let imageUrl = '';
    if (selectedImage) {
      setIsUploading(true);
      const uploadedUrl = await uploadImageToHost(selectedImage);
      setIsUploading(false);
      
      if (uploadedUrl) {
        imageUrl = uploadedUrl;
        textToSend = `${textToSend}\n\n[User attached an image: ${imageUrl}]\nIf I asked to use this image, please embed it in the code using this URL. If this is a reference image, use it to guide the visual style.`;
      } else {
        textToSend = `${textToSend}\n\n[Image upload failed, please ignore image context]`;
      }
      removeImage();
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: overrideInput || input || (selectedImage ? "Analyzed attached image" : ""),
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    // Clear input only if we didn't override it (if we overrode it, it came from landing page which uses its own state)
    if (!overrideInput) {
       setInput('');
    }

    const thinkingId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: thinkingId,
      role: 'model',
      content: '',
      timestamp: Date.now(),
      isThinking: true
    }]);

    // Convert current files to XML context for the AI
    let fileContext = "";
    if (Object.keys(files).length > 0) {
       fileContext = Object.entries(files).map(([name, content]) => `<file name="${name}">\n${content}\n</file>`).join("\n\n");
    }

    const aiResponseText = await sendMessageToGemini(messages, textToSend, fileContext);

    setMessages(prev => prev.map(msg => 
      msg.id === thinkingId 
        ? { ...msg, content: aiResponseText, isThinking: false } 
        : msg
    ));
    
    setIsGenerating(false);
  };

  const handleErrorFix = (errorMessage: string) => {
    const fixPrompt = `I am getting this error in the preview: "${errorMessage}". Please fix the code. Regenerate the necessary files to resolve this issue.`;
    handleSubmit(undefined, fixPrompt);
  };

  const handleNewChat = () => {
    setCurrentProjectId(null);
    setMessages([{
      id: Date.now().toString(),
      role: 'model',
      content: "# New Session ✨\n\nReady to create something amazing. Tell me your idea!",
      timestamp: Date.now()
    }]);
    setFiles({ 'App.tsx': DEFAULT_CODE }); 
    setHistory([{ 'App.tsx': DEFAULT_CODE }]);
    setHistoryIndex(0);
    setActiveTab(ViewMode.PREVIEW);
    setCurrentPage(Page.HOME); // Go to Home on new chat
  };

  // Page Rendering Logic
  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return <LandingPage onStart={handleStartBuilding} />;
      case Page.SETTINGS:
        return <Settings />;
      case Page.PROJECTS:
        return <Projects projects={savedProjects} onLoadProject={loadProject} onDeleteProject={deleteProject} />;
      case Page.WORKSPACE:
      default:
        return (
          <div className="flex-1 flex overflow-hidden">
            {/* Left: Chat Area */}
            <div className={`flex flex-col transition-all duration-300 ease-in-out relative ${activeTab === ViewMode.CHAT ? 'w-full' : 'w-[45%] min-w-[400px] border-r border-gray-100'}`}>
              
              {/* Chat History */}
              <div className="flex-1 overflow-y-auto bg-white relative scrollbar-hide">
                 <div className="sticky top-0 h-24 bg-gradient-to-b from-white via-white to-transparent z-10 pointer-events-none"></div>
                 <div className="pb-64 pt-4 px-2">
                   {messages.map((msg) => (
                     <ChatMessage 
                        key={msg.id} 
                        message={msg} 
                        onRestore={handleRestore}
                     />
                   ))}
                   <div ref={messagesEndRef} />
                 </div>
              </div>

              {/* Input Area - Floating */}
              <div className="absolute bottom-8 left-0 right-0 px-6 z-20 pointer-events-none flex justify-center">
                 <div className="w-full max-w-3xl relative group pointer-events-auto">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-[32px] opacity-60 blur-xl transition-opacity duration-500"></div>
                    
                    <div className="relative bg-white rounded-[26px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)] ring-1 ring-gray-100 flex flex-col transition-all duration-300">
                       
                       {/* Drop-up Integrations Menu */}
                       {showIntegrations && (
                          <div className="absolute bottom-full left-0 mb-4 w-full bg-white/95 backdrop-blur-xl border border-gray-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-3xl p-4 animate-in slide-in-from-bottom-2 fade-in duration-300 z-50">
                              <div className="flex items-center gap-2 px-2 pb-3 border-b border-gray-100 mb-2">
                                  <Sparkles size={14} className="text-blue-500" />
                                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Available Integrations</span>
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                  {INTEGRATIONS.map((item) => (
                                      <button
                                          key={item.name}
                                          onClick={() => handleIntegrationSelect(item)}
                                          className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-gray-50 transition-all group border border-transparent hover:border-gray-200/60"
                                      >
                                          <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform shadow-sm`}>
                                              {item.icon}
                                          </div>
                                          <div className="text-center">
                                              <div className="text-sm font-semibold text-gray-900">{item.name}</div>
                                              <div className="text-[10px] text-gray-400 font-medium">{item.desc}</div>
                                          </div>
                                      </button>
                                  ))}
                              </div>
                          </div>
                       )}

                       {imagePreview && (
                         <div className="px-5 pt-4 pb-0">
                           <div className="relative inline-block">
                             <img src={imagePreview} alt="Upload preview" className="h-16 w-auto rounded-lg border border-gray-200 shadow-sm" />
                             <button 
                               onClick={removeImage}
                               className="absolute -top-2 -right-2 bg-white rounded-full p-0.5 shadow-md border border-gray-200 hover:bg-gray-100 transition-colors"
                             >
                               <X size={14} className="text-gray-500" />
                             </button>
                           </div>
                         </div>
                       )}

                       <textarea
                         value={input}
                         onChange={handleInputChange}
                         onKeyDown={(e) => {
                           if (e.key === 'Enter' && !e.shiftKey) {
                             e.preventDefault();
                             handleSubmit();
                           }
                         }}
                         placeholder="Ask S1 Max to build... or type /"
                         className="w-full max-h-60 p-5 pb-16 bg-transparent border-none focus:ring-0 resize-none text-gray-900 placeholder:text-gray-400 text-[16px] leading-relaxed font-medium"
                         rows={input.split('\n').length > 3 ? 3 : 1}
                         style={{ minHeight: '80px' }}
                       />
                       
                       {/* Input Toolbar */}
                       <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-white/50 backdrop-blur-sm rounded-2xl p-1.5">
                         <div className="flex items-center gap-1 pl-2">
                            <input 
                              type="file" 
                              ref={fileInputRef} 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleFileSelect}
                            />
                            <button 
                              onClick={() => fileInputRef.current?.click()}
                              className={`p-2 rounded-full transition-all duration-200 ${selectedImage ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-black hover:bg-gray-100'}`} 
                              title="Attach Image"
                            >
                              {selectedImage ? <ImageIcon size={18} /> : <Paperclip size={18} />}
                            </button>
                            <button 
                              onClick={handleVoiceInput}
                              className={`p-2 rounded-full transition-all duration-200 ${isListening ? 'text-red-600 bg-red-50 animate-pulse' : 'text-gray-400 hover:text-black hover:bg-gray-100'}`}
                              title="Voice Input"
                            >
                              <Mic size={18} />
                            </button>
                         </div>
                         <button 
                           onClick={() => handleSubmit()}
                           disabled={(!input.trim() && !selectedImage) || isGenerating}
                           className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 shadow-sm ${input.trim() || selectedImage ? 'bg-black text-white hover:scale-105 hover:shadow-md' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
                         >
                           {isGenerating || isUploading ? (
                             <Loader2 size={20} className="animate-spin" />
                           ) : (
                             <ArrowUp size={20} strokeWidth={2.5} />
                           )}
                         </button>
                       </div>
                    </div>
                    
                    <div className="text-center mt-4">
                      <p className="text-[11px] text-gray-400 font-medium tracking-wide inline-flex items-center gap-1.5 bg-white/90 px-3 py-1 rounded-full shadow-sm border border-gray-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        S1 Max is ready to code
                      </p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Right: Preview/Code Area */}
            <div className="flex-1 bg-gray-50 relative border-l border-gray-200/50">
               <PreviewPane 
                  activeTab={activeTab} 
                  setActiveTab={setActiveTab} 
                  files={files} 
                  onErrorFix={handleErrorFix}
                  isGenerating={isGenerating}
                  onUndo={handleUndo}
                  onRedo={handleRedo}
                  onSave={handleRenameProject}
                  canUndo={historyIndex > 0}
                  canRedo={historyIndex < history.length - 1}
               />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden selection:bg-black selection:text-white font-sans text-[#18181b]">
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        onNewChat={handleNewChat}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <div className="flex-1 flex flex-col relative min-w-0 bg-white">
        {renderContent()}
      </div>

      {/* Integration Credentials Modal */}
      {selectedIntegration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden ring-1 ring-gray-200">
             {/* Header */}
             <div className={`p-6 ${selectedIntegration.bg} flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                   <div className={`p-2 bg-white rounded-xl shadow-sm ${selectedIntegration.color}`}>
                     {selectedIntegration.icon}
                   </div>
                   <div>
                     <h3 className="text-lg font-bold text-gray-900">{selectedIntegration.name}</h3>
                     <p className="text-xs text-gray-600 font-medium opacity-80">Configure Credentials</p>
                   </div>
                </div>
                <button onClick={() => setSelectedIntegration(null)} className="p-1 rounded-full bg-white/50 hover:bg-white text-gray-500 transition-colors">
                  <X size={16} />
                </button>
             </div>
             
             {/* Form */}
             <div className="p-6 space-y-4">
                <div className="text-sm text-gray-500 mb-2">
                  Enter your credentials to allow S1 Max to configure this integration securely.
                </div>
                {selectedIntegration.fields.map((field, index) => (
                   <div key={field.key} className="space-y-1.5">
                     <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">{field.label}</label>
                     <input 
                       type={field.type} 
                       placeholder={field.placeholder}
                       value={credentialValues[field.key] || ''}
                       onChange={(e) => setCredentialValues(prev => ({...prev, [field.key]: e.target.value}))}
                       autoFocus={index === 0}
                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all text-sm font-mono"
                     />
                   </div>
                ))}
                
                <div className="pt-2">
                  <button 
                    onClick={submitCredentials}
                    className="w-full py-3 bg-black text-white rounded-xl font-semibold shadow-lg shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={18} />
                    Connect & Configure
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;