import axios from 'axios';
import { File as ExcelFile } from '@types/index';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const filesApi = {
  getAll: async () => {
    const response = await api.get<ExcelFile[]>('/files');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ExcelFile>(`/files/${id}`);
    return response.data;
  },

  upload: async (file: globalThis.File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<ExcelFile>('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/files/${id}`);
  },

  getSheets: async (fileId: string) => {
    const response = await api.get(`/files/${fileId}/sheets`);
    return response.data;
  },

  getSheetData: async (fileId: string, sheetName: string, page = 1, limit = 100) => {
    const response = await api.get(
      `/files/${fileId}/sheets/${encodeURIComponent(sheetName)}/data`,
      { params: { page, limit } }
    );
    return response.data as { rows: Record<string, any>[]; total: number; page: number; limit: number };
  },

  updateSheetRow: async (fileId: string, sheetName: string, rowIndex: number, rowData: Record<string, any>) => {
    const response = await api.put(
      `/files/${fileId}/sheets/${encodeURIComponent(sheetName)}/data/${rowIndex}`,
      rowData
    );
    return response.data;
  },
};

export default api;
