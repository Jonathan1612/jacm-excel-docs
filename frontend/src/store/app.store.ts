import { create } from 'zustand';
import { File, Relationship, ProcessingJob } from '@types/index';

interface AppState {
  // Files
  files: File[];
  selectedFileId: string | null;
  addFile: (file: File) => void;
  removeFile: (fileId: string) => void;
  setFiles: (files: File[]) => void;
  selectFile: (fileId: string | null) => void;

  // Relationships
  relationships: Relationship[];
  addRelationship: (rel: Relationship) => void;
  removeRelationship: (relId: string) => void;
  setRelationships: (rels: Relationship[]) => void;

  // Processing jobs
  jobs: ProcessingJob[];
  addJob: (job: ProcessingJob) => void;
  updateJob: (jobId: string, updates: Partial<ProcessingJob>) => void;
  removeJob: (jobId: string) => void;
  setJobs: (jobs: ProcessingJob[]) => void;

  // UI state
  isLoading: boolean;
  error: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Files
  files: [],
  selectedFileId: null,
  addFile: (file) => set((state) => ({ files: [...state.files, file] })),
  removeFile: (fileId) =>
    set((state) => ({
      files: state.files.filter((f) => f.id !== fileId),
      selectedFileId: state.selectedFileId === fileId ? null : state.selectedFileId,
    })),
  setFiles: (files) => set({ files }),
  selectFile: (fileId) => set({ selectedFileId: fileId }),

  // Relationships
  relationships: [],
  addRelationship: (rel) =>
    set((state) => ({ relationships: [...state.relationships, rel] })),
  removeRelationship: (relId) =>
    set((state) => ({
      relationships: state.relationships.filter((r) => r.id !== relId),
    })),
  setRelationships: (rels) => set({ relationships: rels }),

  // Jobs
  jobs: [],
  addJob: (job) => set((state) => ({ jobs: [...state.jobs, job] })),
  updateJob: (jobId, updates) =>
    set((state) => ({
      jobs: state.jobs.map((j) => (j.id === jobId ? { ...j, ...updates } : j)),
    })),
  removeJob: (jobId) =>
    set((state) => ({
      jobs: state.jobs.filter((j) => j.id !== jobId),
    })),
  setJobs: (jobs) => set({ jobs }),

  // UI
  isLoading: false,
  error: null,
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
