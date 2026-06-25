import { Repository } from 'typeorm';
import { RelationshipEntity } from '@modules/relationships/entities/relationship.entity';

export class RelationshipService {
  constructor(private relationshipRepository: Repository<RelationshipEntity>) {}

  async getAllRelationships(): Promise<RelationshipEntity[]> {
    return await this.relationshipRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async createRelationship(data: Partial<RelationshipEntity>): Promise<RelationshipEntity> {
    const relationship = this.relationshipRepository.create(data);
    return await this.relationshipRepository.save(relationship);
  }

  async deleteRelationship(id: string): Promise<void> {
    const relationship = await this.relationshipRepository.findOne({ where: { id } });
    if (!relationship) {
      throw new Error('Relationship not found');
    }
    await this.relationshipRepository.remove(relationship);
  }

  async getRelationshipsBySheets(
    fromSheetId: string,
    toSheetId: string
  ): Promise<RelationshipEntity[]> {
    return await this.relationshipRepository.find({
      where: { fromSheetId, toSheetId },
    });
  }
}
