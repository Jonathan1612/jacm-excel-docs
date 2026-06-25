import React from 'react';
import { File as FileIcon, Trash2 } from 'lucide-react';
import { File } from '@types/index';

interface FileListProps {
  files: File[];
  selectedFileId?: string;
  onSelect: (fileId: string) => void;
  onDelete: (fileId: string) => void;
}

export const FileList: React.FC<FileListProps> = ({
  files,
  selectedFileId,
  onSelect,
  onDelete,
}) => {
  if (files.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No files uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {files.map((file) => (
        <div
          key={file.id}
          className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
            selectedFileId === file.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
          onClick={() => onSelect(file.id)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              <FileIcon className="text-gray-400 mt-1" size={20} />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">{file.originalName}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  {file.metadata.sheetCount} sheets • {file.metadata.totalRows} rows
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(file.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(file.id);
              }}
              className="text-red-500 hover:text-red-700 p-2"
              title="Delete file"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
