import React from 'react';
import { FileUpload } from '@components/FileUpload';
import { FileList } from '@components/FileList';
import { DataTable } from '@components/DataTable';
import { useFiles, useLoading } from '@hooks/index';
import { filesApi } from '@hooks/api';
import { Loader } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { files, selectedFileId, selectFile, addFile, removeFile, setFiles } = useFiles();
  const { isLoading, setLoading, error, setError } = useLoading();
  const [selectedSheet, setSelectedSheet] = React.useState<string | null>(null);

  React.useEffect(() => {
    loadFiles();
  }, []);

  // Reset sheet selection when file changes
  React.useEffect(() => {
    const file = files.find((f) => f.id === selectedFileId);
    if (file && file.sheets.length > 0) {
      setSelectedSheet(file.sheets[0].name);
    } else {
      setSelectedSheet(null);
    }
  }, [selectedFileId]);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const data = await filesApi.getAll();
      setFiles(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (uploadedFiles: File[]) => {
    try {
      setLoading(true);
      setError(null);
      for (const file of uploadedFiles) {
        const result = await filesApi.upload(file as unknown as globalThis.File);
        addFile(result);
        selectFile(result.id);
      }
    } catch (error: any) {
      setError(error?.response?.data?.error || error.message || 'Error al subir el archivo');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (fileId: string) => {
    try {
      setLoading(true);
      await filesApi.delete(fileId);
      removeFile(fileId);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedFile = files.find((f) => f.id === selectedFileId);

  return (
    <div className="space-y-6">
      {/* Error banner */}
      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700 font-bold ml-4">✕</button>
        </div>
      )}

      {/* Upload Section */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Subir archivos Excel</h2>
        <FileUpload onFileSelect={handleFileUpload} />
      </div>

      {/* Files List */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Archivos</h2>
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader className="animate-spin text-blue-500" size={32} />
          </div>
        )}
        <FileList
          files={files}
          selectedFileId={selectedFileId}
          onSelect={selectFile}
          onDelete={handleDelete}
        />
      </div>

      {/* Sheet Data Table */}
      {selectedFile && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">{selectedFile.originalName}</h2>
            <span className="text-sm text-gray-500">
              {selectedFile.metadata.totalRows} filas · {selectedFile.metadata.sheetCount} hojas
            </span>
          </div>

          {/* Sheet Tabs */}
          {selectedFile.sheets.length > 1 && (
            <div className="flex gap-1 mb-4 border-b border-gray-200 overflow-x-auto">
              {selectedFile.sheets.map((sheet) => (
                <button
                  key={sheet.name}
                  onClick={() => setSelectedSheet(sheet.name)}
                  className={`px-4 py-2 text-sm font-medium rounded-t whitespace-nowrap transition-colors ${
                    selectedSheet === sheet.name
                      ? 'bg-blue-600 text-white border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {sheet.name}
                  <span className="ml-2 text-xs opacity-70">
                    ({sheet.rowCount.toLocaleString()} filas)
                  </span>
                </button>
              ))}
            </div>
          )}

          {selectedSheet && selectedFileId && (
            <DataTable fileId={selectedFileId} sheetName={selectedSheet} />
          )}
        </div>
      )}
    </div>
  );
};

