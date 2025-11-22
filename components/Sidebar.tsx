
import React from 'react';
import { Plus, LayoutGrid, Settings as SettingsIcon, FolderGit2, ChevronLeft, LogOut, Home } from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  onNewChat: () => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar, onNewChat, currentPage, onNavigate }) => {
  
  if (!isOpen) {
    return (
      <div className="h-screen w-16 border-r border-gray-100 bg-gray-50/50 flex flex-col items-center py-6 gap-6 transition-all duration-300 z-30">
        <button onClick={toggleSidebar} className="p-2 hover:bg-gray-200 rounded-xl text-gray-500 transition-colors">
          <LayoutGrid size={20} />
        </button>
        <div className="w-8 h-px bg-gray-200"></div>
        <button 
          onClick={() => onNavigate(Page.HOME)} 
          className={`p-2 rounded-xl transition-colors ${currentPage === Page.HOME ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
          title="Home"
        >
          <Home size={20} />
        </button>
        <button 
          onClick={() => onNavigate(Page.WORKSPACE)} 
          className={`p-2 rounded-xl transition-colors ${currentPage === Page.WORKSPACE ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
          title="Workspace"
        >
          <Plus size={20} />
        </button>
        <button 
          onClick={() => onNavigate(Page.PROJECTS)} 
          className={`p-2 rounded-xl transition-colors ${currentPage === Page.PROJECTS ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
          title="Projects"
        >
          <FolderGit2 size={20} />
        </button>
        <div className="flex-1"></div>
        <button 
          onClick={() => onNavigate(Page.SETTINGS)} 
          className={`p-2 rounded-xl transition-colors ${currentPage === Page.SETTINGS ? 'bg-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
          title="Settings"
        >
          <SettingsIcon size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-64 border-r border-gray-100 bg-gray-50/30 flex flex-col transition-all duration-300 backdrop-blur-xl z-30">
      {/* Header */}
      <div className="p-5 flex items-center justify-between border-b border-gray-100/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm">
            S1
          </div>
          <span className="font-bold text-gray-900 tracking-tight text-lg">S1 Max</span>
        </div>
        <button onClick={toggleSidebar} className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-colors">
          <ChevronLeft size={18} />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="p-4 space-y-1">
        <div className="px-2 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu</div>
        
        <button 
          onClick={() => onNavigate(Page.HOME)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${currentPage === Page.HOME ? 'bg-white shadow-sm text-black ring-1 ring-gray-100' : 'text-gray-600 hover:bg-gray-100/80 hover:text-black'}`}
        >
          <Home size={18} />
          <span>Home</span>
        </button>

        <button 
          onClick={() => onNavigate(Page.WORKSPACE)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${currentPage === Page.WORKSPACE ? 'bg-white shadow-sm text-black ring-1 ring-gray-100' : 'text-gray-600 hover:bg-gray-100/80 hover:text-black'}`}
        >
          <Plus size={18} />
          <span>Workspace</span>
        </button>

        <button 
          onClick={() => onNavigate(Page.PROJECTS)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${currentPage === Page.PROJECTS ? 'bg-white shadow-sm text-black ring-1 ring-gray-100' : 'text-gray-600 hover:bg-gray-100/80 hover:text-black'}`}
        >
          <FolderGit2 size={18} />
          <span>My Projects</span>
        </button>

        <button 
          onClick={() => onNavigate(Page.SETTINGS)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${currentPage === Page.SETTINGS ? 'bg-white shadow-sm text-black ring-1 ring-gray-100' : 'text-gray-600 hover:bg-gray-100/80 hover:text-black'}`}
        >
          <SettingsIcon size={18} />
          <span>Settings</span>
        </button>
      </div>

      <div className="flex-1"></div>

      {/* User Footer */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-600 flex items-center justify-center text-xs font-bold text-white">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">John Doe</div>
            <div className="text-xs text-gray-500">Pro Plan</div>
          </div>
          <LogOut size={16} className="text-gray-400 cursor-pointer hover:text-red-500 transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;