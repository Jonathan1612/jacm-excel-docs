import { Router, Request, Response } from 'express';
import { RelationshipService } from '@modules/relationships/services';

export const createRelationshipsRouter = (relationshipService: RelationshipService) => {
  const router = Router();

  /**
   * Get all relationships
   */
  router.get('/', async (req: Request, res: Response) => {
    try {
      const relationships = await relationshipService.getAllRelationships();
      res.json(relationships);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * Create relationship
   */
  router.post('/', async (req: Request, res: Response) => {
    try {
      const relationship = await relationshipService.createRelationship(req.body);
      res.status(201).json(relationship);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  /**
   * Delete relationship
   */
  router.delete('/:id', async (req: Request, res: Response) => {
    try {
      await relationshipService.deleteRelationship(req.params.id);
      res.json({ message: 'Relationship deleted' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};
