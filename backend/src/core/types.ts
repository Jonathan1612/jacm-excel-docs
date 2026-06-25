// Column data types
export enum ColumnType {
  STRING = 'STRING',
  NUMBER = 'NUMBER',
  DATE = 'DATE',
  BOOLEAN = 'BOOLEAN',
  UNKNOWN = 'UNKNOWN',
}

// Relationship types
export enum RelationshipType {
  ONE_TO_ONE = 'ONE_TO_ONE',
  ONE_TO_MANY = 'ONE_TO_MANY',
  MANY_TO_MANY = 'MANY_TO_MANY',
}

// Processing types
export enum ProcessingType {
  JOIN = 'JOIN',
  FILTER = 'FILTER',
  TRANSFORM = 'TRANSFORM',
  AGGREGATE = 'AGGREGATE',
  CUSTOM = 'CUSTOM',
}

// Status types
export enum ExecutionStatus {
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

// Interfaces
export interface FileMetadata {
  sheetCount: number;
  totalRows: number;
  columns: ColumnInfo[];
  format: string;
  uploadedAt: Date;
}

export interface ColumnInfo {
  name: string;
  type: ColumnType;
  sampleValues: (string | number | boolean | null)[];
  uniqueCount: number;
}

export interface RelationshipConfig {
  fromSheetId: string;
  toSheetId: string;
  fromColumn: string;
  toColumn: string;
  type: RelationshipType;
}

export interface ProcessingConfig {
  name: string;
  description?: string;
  steps: ProcessingStep[];
}

export interface ProcessingStep {
  type: ProcessingType;
  config: Record<string, any>;
}
