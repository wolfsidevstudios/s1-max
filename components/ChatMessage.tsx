
import React from 'react';
import { Message, FileMap } from '../types';
import { Bot, User, Sparkles, FileCode, RotateCcw } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
  onRestore?: (files: FileMap) => void;
}

// Helper to parse Markdown and hide XML file blocks
const formatContent = (content: string) => {
  // 1. Remove <file> tags and their content from the visible chat
  // We'll replace them with a summary indicator
  const fileBlockRegex = /<file name="(.*?)">[\s\S]*?<\/file>/g;
  
  let hasFiles = false;
  const cleanedContent = content.replace(fileBlockRegex, (match, fileName) => {
    hasFiles = true;
    return ''; // Remove the code block from chat view
  });

  // 2. Process the remaining text
  const parts = cleanedContent.split('\n');
  
  return (
    <>
      {parts.map((line, index) => {
        const key = index;

        if (line.trim() === '') {
          return <div key={key} className="h-2"></div>;
        }

        // Headers
        if (line.startsWith('# ')) {
          return <h1 key={key} className="text-xl font-bold text-gray-900 mt-4 mb-2 tracking-tight">{line.replace('# ', '')}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={key} className="text-lg font-semibold text-gray-800 mt-3 mb-2 tracking-tight">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={key} className="text-base font-semibold text-gray-800 mt-2 mb-1">{line.replace('### ', '')}</h3>;
        }

        // Bullet points
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          const text = line.replace(/^[-*]\s+/, '');
          return (
            <div key={key} className="flex items-start gap-2 my-1 pl-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <span className="text-gray-700 leading-relaxed">{parseBold(text)}</span>
            </div>
          );
        }

        // Regular paragraph
        return (
          <p key={key} className="text-gray-600 leading-relaxed my-1">
            {parseBold(line)}
          </p>
        );
      })}
      
      {hasFiles && (
         <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200/60 flex items-center gap-3 shadow-sm">
           <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
             <FileCode size={20} />
           </div>
           <div>
             <div className="text-sm font-semibold text-gray-900">Project Files Generated</div>
             <div className="text-xs text-gray-500">Check the Code tab to view the source.</div>
           </div>
         </div>
      )}
    </>
  );
};

// Helper to parse **bold** inside a string
const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onRestore }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`group flex gap-4 w-full max-w-3xl mx-auto py-4 px-6 transition-colors rounded-2xl ${isUser ? 'bg-transparent' : 'hover:bg-gray-50/50'}`}>
      <div className="flex-shrink-0 mt-1">
        {isUser ? (
          <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
            <User size={18} className="text-gray-400" />
          </div>
        ) : (
          <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center shadow-md shadow-black/20 ring-4 ring-gray-50">
            <Sparkles size={16} className="text-white fill-current" />
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-sm font-medium ${isUser ? 'text-gray-900' : 'text-black'}`}>
            {isUser ? 'You' : 'S1 Max'}
          </span>
          {!isUser && <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-500">AI</span>}
        </div>
        
        <div className="text-[15px]">
          {message.isThinking ? (
             <div className="flex items-center gap-3 text-gray-400 pt-1">
               <div className="flex gap-1">
                 <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                 <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
               <span className="text-sm font-medium">Thinking...</span>
             </div>
          ) : (
            <div className="prose-custom">
              {formatContent(message.content)}
            </div>
          )}
        </div>
        
        {/* Restore Version Button */}
        {!isUser && message.fileState && (
           <button 
             onClick={() => onRestore && onRestore(message.fileState!)}
             className="mt-3 flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors border border-gray-200/80"
           >
             <RotateCcw size={14} />
             Restore this version
           </button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
