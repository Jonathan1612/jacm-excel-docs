import 'module-alias/register';
import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { AppDataSource } from '@config/database';
import { createFilesRouter } from '@modules/files/controllers';
import { createRelationshipsRouter } from '@modules/relationships/controllers';
import { createProcessingRouter } from '@modules/processing/controllers';
import { createExportsRouter } from '@modules/exports/controllers';
import { FileService } from '@modules/files/services';
import { RelationshipService } from '@modules/relationships/services';
import { FileEntity, SheetEntity } from '@modules/files/entities';
import { RelationshipEntity } from '@modules/relationships/entities/relationship.entity';
import * as fs from 'fs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb' }));

// Create uploads directory with absolute path so it works regardless of CWD
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '../uploads');
process.env.UPLOAD_DIR = uploadDir;
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Initialize database and routes
async function bootstrap() {
  try {
    // Initialize database
    await AppDataSource.initialize();
    console.log('✓ Database connected');

    // Create services
    const fileRepository = AppDataSource.getRepository(FileEntity);
    const sheetRepository = AppDataSource.getRepository(SheetEntity);
    const relationshipRepository = AppDataSource.getRepository(RelationshipEntity);
    
    const fileService = new FileService(fileRepository, sheetRepository);
    const relationshipService = new RelationshipService(relationshipRepository);

    // Routes
    app.use('/api/files', createFilesRouter(fileService));
    app.use('/api/relationships', createRelationshipsRouter(relationshipService));
    app.use('/api/processing', createProcessingRouter());
    app.use('/api/exports', createExportsRouter());

    // Health check
    app.get('/api/health', (req, res) => {
      res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        database: 'connected',
        version: '1.0.0',
      });
    });

    // API documentation
    app.get('/api', (req, res) => {
      res.json({
        message: 'JACM Excel Processor API',
        version: '1.0.0',
        endpoints: {
          files: '/api/files',
          relationships: '/api/relationships',
          processing: '/api/processing',
          exports: '/api/exports',
          health: '/api/health',
        },
      });
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: 'Route not found' });
    });

    // Error handler
    app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error(err);
      res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
      });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ API available at http://localhost:${PORT}/api`);
      console.log(`✓ Health check at http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();

export default app;
