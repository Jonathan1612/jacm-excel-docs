import ExcelJS from 'exceljs';
import { ColumnType, ColumnInfo, FileMetadata } from '@core/types';

export class ExcelAnalyzer {
  /**
   * Analyzes an Excel file and extracts metadata
   */
  static async analyzeFile(filePath: string): Promise<FileMetadata> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const columns: ColumnInfo[] = [];
    let totalRows = 0;

    // Analyze all sheets
    for (const worksheet of workbook.worksheets) {
      const wsColumns = this.analyzeSheet(worksheet);
      columns.push(...wsColumns);
      totalRows += worksheet.rowCount;
    }

    return {
      sheetCount: workbook.worksheets.length,
      totalRows,
      columns,
      format: 'xlsx',
      uploadedAt: new Date(),
    };
  }

  /**
   * Analyzes a single worksheet
   */
  private static analyzeSheet(worksheet: ExcelJS.Worksheet): ColumnInfo[] {
    const columns: ColumnInfo[] = [];
    const headerRow = worksheet.getRow(1);

    if (!headerRow.values || headerRow.values.length === 0) {
      return columns;
    }

    // Get header values - cast to array of any
    const headerValues = headerRow.values as any[];
    const headers = headerValues.filter((v: any) => v !== null && v !== undefined);

    // Analyze each column
    for (let colIndex = 1; colIndex <= headers.length; colIndex++) {
      const columnName = headers[colIndex - 1]?.toString() || `Column_${colIndex}`;
      const samples: (string | number | boolean | null)[] = [];
      const values = new Set<string>();

      // Sample first 100 rows to determine type
      for (let rowIndex = 2; rowIndex <= Math.min(102, worksheet.rowCount); rowIndex++) {
        const cell = worksheet.getCell(rowIndex, colIndex);
        if (cell.value !== null && cell.value !== undefined) {
          samples.push(cell.value as any);
          values.add(String(cell.value));
        }
      }

      const columnType = this.detectColumnType(samples);

      columns.push({
        name: columnName,
        type: columnType,
        sampleValues: samples.slice(0, 5),
        uniqueCount: values.size,
      });
    }

    return columns;
  }

  /**
   * Detects the data type of a column based on sample values
   */
  private static detectColumnType(samples: any[]): ColumnType {
    if (samples.length === 0) return ColumnType.UNKNOWN;

    const types = new Set<ColumnType>();

    for (const sample of samples) {
      if (sample === null || sample === undefined) continue;

      if (typeof sample === 'boolean') {
        types.add(ColumnType.BOOLEAN);
      } else if (typeof sample === 'number') {
        types.add(ColumnType.NUMBER);
      } else if (sample instanceof Date) {
        types.add(ColumnType.DATE);
      } else if (typeof sample === 'string') {
        // Try to parse as date
        const date = new Date(sample);
        if (!isNaN(date.getTime())) {
          types.add(ColumnType.DATE);
        } else {
          types.add(ColumnType.STRING);
        }
      }
    }

    if (types.size === 1) {
      return Array.from(types)[0];
    }

    // If mixed, default to STRING
    return ColumnType.STRING;
  }

  /**
   * Extracts all data from a sheet
   */
  static async extractSheetData(
    filePath: string,
    sheetName: string
  ): Promise<Record<string, any>[]> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const data: Record<string, any>[] = [];
    const headerRow = worksheet.getRow(1);
    const headerValues = headerRow.values as any[];
    const headers = (headerValues?.filter((v: any) => v !== null && v !== undefined) || []) as string[];

    for (let rowIndex = 2; rowIndex <= worksheet.rowCount; rowIndex++) {
      const row = worksheet.getRow(rowIndex);
      const rowData: Record<string, any> = {};

      for (let colIndex = 1; colIndex <= headers.length; colIndex++) {
        const header = headers[colIndex - 1];
        const cell = row.getCell(colIndex);
        rowData[String(header)] = cell.value;
      }

      data.push(rowData);
    }

    return data;
  }

  /**
   * Writes updated data back to a sheet in the Excel file
   */
  static async writeSheetRow(
    filePath: string,
    sheetName: string,
    rowIndex: number,
    rowData: Record<string, any>
  ): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const headerRow = worksheet.getRow(1);
    const headerValues = headerRow.values as any[];
    const headers = (headerValues?.filter((v: any) => v !== null && v !== undefined) || []) as string[];

    // rowIndex is 0-based from client, Excel rows start at 2 (row 1 = headers)
    const excelRowIndex = rowIndex + 2;
    const row = worksheet.getRow(excelRowIndex);

    for (let colIndex = 1; colIndex <= headers.length; colIndex++) {
      const header = String(headers[colIndex - 1]);
      if (header in rowData) {
        row.getCell(colIndex).value = rowData[header];
      }
    }

    row.commit();
    await workbook.xlsx.writeFile(filePath);
  }

  /**
   * Gets sheet names from a file
   */
  static async getSheetNames(filePath: string): Promise<string[]> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    return workbook.worksheets.map((ws) => ws.name);
  }
}
