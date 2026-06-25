export interface File {
  id: string;
  name: string;
  originalName: string;
  mimeType: string;
  size: number;
  metadata: FileMetadata;
  sheets: Sheet[];
  createdAt: string;
  updatedAt: string;
}

export interface FileMetadata {
  sheetCount: number;
  totalRows: number;
  columns: ColumnInfo[];
  format: string;
  uploadedAt: string;
}

export interface Sheet {
  id: string;
  fileId: string;
  name: string;
  rowCount: number;
  columnCount: number;
  columns: ColumnInfo[];
  createdAt: string;
}

export interface ColumnInfo {
  name: string;
  type: 'STRING' | 'NUMBER' | 'DATE' | 'BOOLEAN' | 'UNKNOWN';
  sampleValues: any[];
  uniqueCount: number;
}

export interface Relationship {
  id: string;
  fromSheetId: string;
  toSheetId: string;
  fromColumn: string;
  toColumn: string;
  type: 'ONE_TO_ONE' | 'ONE_TO_MANY' | 'MANY_TO_MANY';
}

export interface ProcessingJob {
  id: string;
  name: string;
  config: ProcessingConfig;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

export interface ProcessingConfig {
  name: string;
  description?: string;
  steps: ProcessingStep[];
}

export interface ProcessingStep {
  type: 'JOIN' | 'FILTER' | 'TRANSFORM' | 'AGGREGATE' | 'CUSTOM';
  config: Record<string, any>;
}

export interface ExportResult {
  id: string;
  processingId: string;
  fileName: string;
  format: 'xlsx' | 'csv' | 'json';
  size: number;
  createdAt: string;
  downloadUrl: string;
}
