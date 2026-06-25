import { Router, Request, Response, NextFunction } from 'express';
import { FileService } from '@modules/files/services';
import multer from 'multer';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.UPLOAD_DIR || './uploads');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = uuidv4();
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req: any, file: any, cb: any) => {
  const allowedMimes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only Excel and CSV files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '52428800') },
});

export const createFilesRouter = (fileService: FileService) => {
  const router = Router();

  /**
   * Upload a file
   */
  router.post('/upload', upload.single('file'), async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file provided' });
      }

      const file = await fileService.processUploadedFile(req.file);
      res.status(201).json(file);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  /**
   * Get all files
   */
  router.get('/', async (req: Request, res: Response) => {
    try {
      const files = await fileService.getAllFiles();
      res.json(files);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Get file details
   */
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const file = await fileService.getFileById(req.params.id);
      if (!file) {
        return res.status(404).json({ error: 'File not found' });
      }
      res.json(file);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Get file sheets
   */
  router.get('/:id/sheets', async (req: Request, res: Response) => {
    try {
      const sheets = await fileService.getFileSheets(req.params.id);
      res.json(sheets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Get sheet row data
   */
  router.get('/:id/sheets/:sheetName/data', async (req: Request, res: Response) => {
    try {
      const { id, sheetName } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 100;
      const data = await fileService.getSheetData(id, decodeURIComponent(sheetName), page, limit);
      res.json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Update a row in a sheet
   */
  router.put('/:id/sheets/:sheetName/data/:rowIndex', async (req: Request, res: Response) => {
    try {
      const { id, sheetName, rowIndex } = req.params;
      const rowData = req.body;
      await fileService.updateSheetRow(id, decodeURIComponent(sheetName), parseInt(rowIndex), rowData);
      res.json({ message: 'Row updated' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Delete file
   */
  router.delete('/:id', async (req: Request, res: Response) => {
    try {
      await fileService.deleteFile(req.params.id);
      res.json({ message: 'File deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};
