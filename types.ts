
export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  isThinking?: boolean;
  fileState?: FileMap;
}

export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  isOpen?: boolean;
  children?: FileNode[];
  language?: string;
}

export type FileMap = Record<string, string>;

export interface Project {
  id: string;
  name: string;
  updatedAt: string;
  status?: 'live' | 'building' | 'offline';
  thumbnail?: string;
  framework?: string;
  files: FileMap;
}

export enum ViewMode {
  CHAT = 'CHAT',
  PREVIEW = 'PREVIEW',
  CODE = 'CODE'
}

export enum Page {
  HOME = 'HOME',
  WORKSPACE = 'WORKSPACE',
  PROJECTS = 'PROJECTS',
  SETTINGS = 'SETTINGS'
}