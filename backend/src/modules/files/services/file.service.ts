import { Repository } from 'typeorm';
import { FileEntity, SheetEntity } from '@modules/files/entities';
import { ExcelAnalyzer } from '@utils/excel-analyzer';
import * as fs from 'fs';
import * as path from 'path';

export class FileService {
  constructor(
    private fileRepository: Repository<FileEntity>,
    private sheetRepository: Repository<SheetEntity>
  ) {}

  /**
   * Process uploaded file
   */
  async processUploadedFile(file: Express.Multer.File): Promise<FileEntity> {
    const filePath = file.path;

    // Analyze file to extract metadata
    const metadata = await ExcelAnalyzer.analyzeFile(filePath);

    // Get sheet names
    const sheetNames = await ExcelAnalyzer.getSheetNames(filePath);

    // Create file entity
    const fileEntity = this.fileRepository.create({
      name: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      filePath,
      metadata,
      sheets: [],
    });

    // Create sheet entities
    for (const sheetName of sheetNames) {
      const sheetData = await ExcelAnalyzer.extractSheetData(filePath, sheetName);
      const sheetColumns = metadata.columns.filter((col) =>
        sheetData.some((row) => row[col.name] !== undefined)
      );

      const sheet = this.sheetRepository.create({
        name: sheetName,
        rowCount: sheetData.length,
        columnCount: sheetColumns.length,
        columns: sheetColumns,
      });

      fileEntity.sheets.push(sheet);
    }

    return await this.fileRepository.save(fileEntity);
  }

  /**
   * Get all files
   */
  async getAllFiles(): Promise<FileEntity[]> {
    return await this.fileRepository.find({
      relations: ['sheets'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get file by ID
   */
  async getFileById(id: string): Promise<FileEntity | null> {
    return await this.fileRepository.findOne({
      where: { id },
      relations: ['sheets'],
    });
  }

  /**
   * Get file sheets
   */
  async getFileSheets(fileId: string): Promise<SheetEntity[]> {
    return await this.sheetRepository.find({
      where: { fileId },
      order: { createdAt: 'ASC' },
    });
  }

  /**
   * Get paginated row data for a specific sheet
   */
  async getSheetData(
    fileId: string,
    sheetName: string,
    page: number,
    limit: number
  ): Promise<{ rows: Record<string, any>[]; total: number; page: number; limit: number }> {
    const file = await this.getFileById(fileId);
    if (!file) throw new Error('File not found');

    const allRows = await ExcelAnalyzer.extractSheetData(file.filePath, sheetName);
    const total = allRows.length;
    const start = (page - 1) * limit;
    const rows = allRows.slice(start, start + limit);

    return { rows, total, page, limit };
  }

  /**
   * Update a single row in a sheet and persist it to the Excel file
   */
  async updateSheetRow(
    fileId: string,
    sheetName: string,
    rowIndex: number,
    rowData: Record<string, any>
  ): Promise<void> {
    const file = await this.getFileById(fileId);
    if (!file) throw new Error('File not found');

    await ExcelAnalyzer.writeSheetRow(file.filePath, sheetName, rowIndex, rowData);
  }

  /**
   * Delete file
   */
  async deleteFile(id: string): Promise<void> {
    const file = await this.getFileById(id);
    if (!file) {
      throw new Error('File not found');
    }

    // Delete physical file
    if (fs.existsSync(file.filePath)) {
      fs.unlinkSync(file.filePath);
    }

    // Delete database record
    await this.fileRepository.remove(file);
  }
}
