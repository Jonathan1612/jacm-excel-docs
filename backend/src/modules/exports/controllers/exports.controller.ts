import { Router, Request, Response } from 'express';

export const createExportsRouter = () => {
  const router = Router();

  /**
   * Export processing result
   */
  router.post('/:processingId', async (req: Request, res: Response) => {
    try {
      // TODO: Implement export service
      res.status(501).json({ message: 'Not implemented yet' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Download export
   */
  router.get('/:exportId/download', async (req: Request, res: Response) => {
    try {
      // TODO: Implement export service
      res.status(501).json({ message: 'Not implemented yet' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};
