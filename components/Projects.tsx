import React from 'react';
import { Project } from '../types';
import { FolderGit2, Clock, MoreHorizontal, ExternalLink, ArrowRight, Trash2 } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  onLoadProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, onLoadProject, onDeleteProject }) => {
  
  return (
    <div className="flex-1 h-full bg-gray-50/50 overflow-y-auto">
      <div className="max-w-6xl mx-auto py-12 px-8">
        
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">My Projects</h1>
            <p className="text-gray-500">Manage and deploy your generated applications.</p>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FolderGit2 className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">No projects yet</h3>
            <p className="text-gray-500 max-w-sm mt-2">Save your current workspace as a project to see it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:shadow-gray-100/50 hover:-translate-y-1 transition-all duration-300">
                
                {/* Preview Thumbnail Placeholder */}
                <div 
                  onClick={() => onLoadProject(project)}
                  className="h-40 bg-gray-100 relative overflow-hidden cursor-pointer"
                >
                   <div className="absolute inset-0 flex items-center justify-center text-gray-300 group-hover:scale-105 transition-transform duration-500">
                      <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center">
                          <span className="font-bold text-2xl text-gray-400">S1</span>
                      </div>
                   </div>
                   <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-gray-600 shadow-sm border border-gray-100">
                      {project.framework || 'React'}
                   </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight truncate pr-2">
                      {project.name}
                    </h3>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteProject(project.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      title="Delete Project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock size={14} />
                      {project.updatedAt}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        project.status === 'live' ? 'bg-green-500 animate-pulse' : 
                        project.status === 'building' ? 'bg-amber-500' : 'bg-gray-300'
                      }`}></span>
                      <span className="text-xs font-medium text-gray-600 capitalize">{project.status || 'offline'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                    <button 
                      onClick={() => onLoadProject(project)}
                      className="flex-1 py-2 bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Open Editor
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;