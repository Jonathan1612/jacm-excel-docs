import React from 'react';
import { Sheet } from '@types/index';

interface SheetDetailsProps {
  sheet: Sheet;
}

export const SheetDetails: React.FC<SheetDetailsProps> = ({ sheet }) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">{sheet.name}</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Rows</p>
            <p className="text-2xl font-bold text-blue-600">{sheet.rowCount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-600">Columns</p>
            <p className="text-2xl font-bold text-blue-600">{sheet.columnCount}</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Columns</h4>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Unique Values</th>
                <th>Sample</th>
              </tr>
            </thead>
            <tbody>
              {sheet.columns.map((col, idx) => (
                <tr key={idx}>
                  <td className="font-medium">{col.name}</td>
                  <td>
                    <span className="px-2 py-1 rounded bg-gray-200 text-xs font-medium">
                      {col.type}
                    </span>
                  </td>
                  <td>{col.uniqueCount}</td>
                  <td className="text-sm text-gray-600">
                    {col.sampleValues[0]?.toString().substring(0, 30) || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
