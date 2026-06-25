import { useCallback } from 'react';
import { useAppStore } from '@store/app.store';

export const useFiles = () => {
  const store = useAppStore();

  return {
    files: store.files,
    selectedFileId: store.selectedFileId,
    selectFile: store.selectFile,
    addFile: store.addFile,
    removeFile: store.removeFile,
    setFiles: store.setFiles,
  };
};

export const useRelationships = () => {
  const store = useAppStore();

  return {
    relationships: store.relationships,
    addRelationship: store.addRelationship,
    removeRelationship: store.removeRelationship,
    setRelationships: store.setRelationships,
  };
};

export const useJobs = () => {
  const store = useAppStore();

  return {
    jobs: store.jobs,
    addJob: store.addJob,
    updateJob: store.updateJob,
    removeJob: store.removeJob,
    setJobs: store.setJobs,
  };
};

export const useLoading = () => {
  const store = useAppStore();

  return {
    isLoading: store.isLoading,
    error: store.error,
    setLoading: store.setLoading,
    setError: store.setError,
  };
};
