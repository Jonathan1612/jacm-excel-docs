import React, { useState, useEffect, useCallback } from 'react';
import { Pencil, Check, X, ChevronLeft, ChevronRight, Loader } from 'lucide-react';
import { filesApi } from '@hooks/api';

interface DataTableProps {
  fileId: string;
  sheetName: string;
}

export const DataTable: React.FC<DataTableProps> = ({ fileId, sheetName }) => {
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [editingRow, setEditingRow] = useState<number | null>(null);
  const [editBuffer, setEditBuffer] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const limit = 50;

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await filesApi.getSheetData(fileId, sheetName, page, limit);
      setRows(data.rows);
      setTotal(data.total);
      if (data.rows.length > 0) {
        setHeaders(Object.keys(data.rows[0]));
      }
    } finally {
      setLoading(false);
    }
  }, [fileId, sheetName, page]);

  useEffect(() => {
    setPage(1);
    setEditingRow(null);
  }, [fileId, sheetName]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const startEdit = (localIndex: number) => {
    setEditingRow(localIndex);
    setEditBuffer({ ...rows[localIndex] });
  };

  const cancelEdit = () => {
    setEditingRow(null);
    setEditBuffer({});
  };

  const saveEdit = async (localIndex: number) => {
    setSaving(true);
    try {
      const globalRowIndex = (page - 1) * limit + localIndex;
      await filesApi.updateSheetRow(fileId, sheetName, globalRowIndex, editBuffer);
      const updated = [...rows];
      updated[localIndex] = { ...editBuffer };
      setRows(updated);
      setEditingRow(null);
    } finally {
      setSaving(false);
    }
  };

  const totalPages = Math.ceil(total / limit);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="animate-spin text-blue-500" size={28} />
      </div>
    );
  }

  if (rows.length === 0) {
    return <p className="text-gray-500 py-4 text-center">No hay datos en esta hoja.</p>;
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-gray-500 w-10">#</th>
              {headers.map((h) => (
                <th key={h} className="px-3 py-2 text-left font-semibold text-gray-700 whitespace-nowrap">
                  {h}
                </th>
              ))}
              <th className="px-3 py-2 w-20"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((row, localIndex) => {
              const isEditing = editingRow === localIndex;
              const rowNum = (page - 1) * limit + localIndex + 1;
              return (
                <tr key={localIndex} className={isEditing ? 'bg-blue-50' : 'hover:bg-gray-50'}>
                  <td className="px-3 py-1.5 text-gray-400 text-xs">{rowNum}</td>
                  {headers.map((h) => (
                    <td key={h} className="px-3 py-1.5">
                      {isEditing ? (
                        <input
                          className="w-full border border-blue-300 rounded px-2 py-0.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                          value={editBuffer[h] ?? ''}
                          onChange={(e) => setEditBuffer({ ...editBuffer, [h]: e.target.value })}
                        />
                      ) : (
                        <span className="text-gray-800">
                          {row[h] === null || row[h] === undefined ? (
                            <span className="text-gray-300 italic">—</span>
                          ) : String(row[h]).length > 60 ? (
                            String(row[h]).substring(0, 60) + '…'
                          ) : (
                            String(row[h])
                          )}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="px-3 py-1.5">
                    {isEditing ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => saveEdit(localIndex)}
                          disabled={saving}
                          className="p-1 text-green-600 hover:text-green-800 disabled:opacity-50"
                          title="Guardar"
                        >
                          {saving ? <Loader size={14} className="animate-spin" /> : <Check size={14} />}
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="p-1 text-red-500 hover:text-red-700"
                          title="Cancelar"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => startEdit(localIndex)}
                        className="p-1 text-gray-400 hover:text-blue-600"
                        title="Editar fila"
                      >
                        <Pencil size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>{total} filas totales</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              Página {page} de {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
